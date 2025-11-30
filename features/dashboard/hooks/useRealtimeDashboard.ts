'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { RealtimeChannel } from '@supabase/supabase-js'

export interface DashboardKPIs {
    totalSales: number
    activeMatches: number
    toDispatch: number
}

export interface RecentActivity {
    id: string
    type: 'match' | 'group_completed' | 'interest' | 'transaction'
    message: string
    dealTitle?: string
    userName?: string
    timestamp: string
    metadata?: Record<string, any>
}

export const useRealtimeDashboard = (sellerId: string | null) => {
    const [kpis, setKpis] = useState<DashboardKPIs>({
        totalSales: 0,
        activeMatches: 0,
        toDispatch: 0
    })
    const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
    const [loading, setLoading] = useState(true)
    const [channels, setChannels] = useState<RealtimeChannel[]>([])

    // Función para cargar KPIs iniciales
    const loadKPIs = useCallback(async () => {
        if (!sellerId) return

        const supabase = createClient()

        try {
            // 1. Obtener deals del vendedor
            const { data: deals, error: dealsError } = await supabase
                .from('deals')
                .select('id')
                .eq('user_id', sellerId)

            if (dealsError || !deals || deals.length === 0) {
                setKpis({ totalSales: 0, activeMatches: 0, toDispatch: 0 })
                return
            }

            const dealIds = deals.map(d => d.id)

            // 2. Calcular Ventas Totales (transacciones pagadas de grupos de estos deals)
            // Primero obtenemos los IDs de grupos de estos deals
            const { data: groups } = await supabase
                .from('match_groups')
                .select('id')
                .in('deal_id', dealIds)

            let totalSales = 0
            if (groups && groups.length > 0) {
                const groupIds = groups.map(g => g.id)
                const { data: transactions, error: transError } = await supabase
                    .from('transactions')
                    .select('amount_total')
                    .in('match_group_id', groupIds)
                    .eq('payment_status', 'paid')

                if (transactions && !transError) {
                    totalSales = transactions.reduce((sum, t) => sum + (Number(t.amount_total) || 0), 0)
                }
            }

            // 3. Contar Matches Activos (grupos abiertos o llenos pero no pagados)
            // Nota: Si match_groups no tiene payment_status, usamos solo status
            const { count: activeMatchesCount, error: matchesError } = await supabase
                .from('match_groups')
                .select('*', { count: 'exact', head: true })
                .in('deal_id', dealIds)
                .in('status', ['open', 'full'])

            // 4. Contar Por Despachar (grupos con transacciones pagadas pero no completados)
            // Verificamos grupos que tienen transacciones pagadas
            let toDispatchCount = 0
            if (groups && groups.length > 0) {
                const groupIds = groups.map(g => g.id)
                const { data: paidTransactions } = await supabase
                    .from('transactions')
                    .select('match_group_id')
                    .in('match_group_id', groupIds)
                    .eq('payment_status', 'paid')

                if (paidTransactions) {
                    const paidGroupIds = [...new Set(paidTransactions.map(t => t.match_group_id))]
                    const { count } = await supabase
                        .from('match_groups')
                        .select('*', { count: 'exact', head: true })
                        .in('id', paidGroupIds)
                        .neq('status', 'completed')
                    
                    toDispatchCount = count || 0
                }
            }

            setKpis({
                totalSales,
                activeMatches: activeMatchesCount || 0,
                toDispatch: toDispatchCount || 0
            })
        } catch (error) {
            console.error('Error loading KPIs:', error)
        }
    }, [sellerId])

    // Función para cargar actividad reciente
    const loadRecentActivity = useCallback(async () => {
        if (!sellerId) return

        const supabase = createClient()

        try {
            // Obtener deals del vendedor
            const { data: deals } = await supabase
                .from('deals')
                .select('id, title')
                .eq('user_id', sellerId)

            if (!deals || deals.length === 0) return

            const dealIds = deals.map(d => d.id)
            const dealMap = new Map(deals.map(d => [d.id, d.title]))

            // Obtener actividad reciente (últimas 20)
            const activities: RecentActivity[] = []

            // 1. Nuevos grupos creados
            const { data: newGroups } = await supabase
                .from('match_groups')
                .select('id, deal_id, created_at, status')
                .in('deal_id', dealIds)
                .order('created_at', { ascending: false })
                .limit(10)

            newGroups?.forEach(group => {
                activities.push({
                    id: group.id,
                    type: 'match',
                    message: `Nuevo grupo formándose`,
                    dealTitle: dealMap.get(group.deal_id),
                    timestamp: group.created_at,
                    metadata: { groupId: group.id, status: group.status }
                })
            })

            // 2. Grupos completados
            const { data: completedGroups } = await supabase
                .from('match_groups')
                .select('id, deal_id, created_at')
                .in('deal_id', dealIds)
                .eq('status', 'completed')
                .order('created_at', { ascending: false })
                .limit(5)

            completedGroups?.forEach(group => {
                activities.push({
                    id: `${group.id}-completed`,
                    type: 'group_completed',
                    message: `Grupo completado exitosamente`,
                    dealTitle: dealMap.get(group.deal_id),
                    timestamp: group.created_at,
                    metadata: { groupId: group.id }
                })
            })

            // 3. Nuevos intereses en ofertas
            const { data: interests } = await supabase
                .from('deal_interests')
                .select(`
                    id,
                    deal_id,
                    user_id,
                    created_at,
                    users!inner(name)
                `)
                .in('deal_id', dealIds)
                .eq('status', 'interested')
                .order('created_at', { ascending: false })
                .limit(10)

            interests?.forEach(interest => {
                const userName = (interest.users as any)?.name || 'Usuario'
                activities.push({
                    id: interest.id,
                    type: 'interest',
                    message: `${userName} mostró interés`,
                    dealTitle: dealMap.get(interest.deal_id),
                    userName,
                    timestamp: interest.created_at,
                    metadata: { dealId: interest.deal_id, userId: interest.user_id }
                })
            })

            // Ordenar por timestamp y tomar los más recientes
            activities.sort((a, b) => 
                new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
            )

            setRecentActivity(activities.slice(0, 20))
        } catch (error) {
            console.error('Error loading recent activity:', error)
        }
    }, [sellerId])

    // Configurar suscripciones en tiempo real
    useEffect(() => {
        if (!sellerId) {
            setLoading(false)
            return
        }

        const supabase = createClient()
        const newChannels: RealtimeChannel[] = []

        // Cargar datos iniciales
        Promise.all([loadKPIs(), loadRecentActivity()]).then(() => {
            setLoading(false)
        })

        // Obtener deal IDs del vendedor para filtrar suscripciones
        supabase
            .from('deals')
            .select('id')
            .eq('user_id', sellerId)
            .then(({ data: deals }) => {
                if (!deals || deals.length === 0) return

                const dealIds = deals.map(d => d.id)

                // 1. Suscripción a match_groups (para KPIs de matches activos y por despachar)
                const matchGroupsChannel = supabase
                    .channel('seller-match-groups')
                    .on(
                        'postgres_changes',
                        {
                            event: '*',
                            schema: 'public',
                            table: 'match_groups',
                            filter: `deal_id=in.(${dealIds.join(',')})`
                        },
                        (payload) => {
                            console.log('Match group changed:', payload)
                            loadKPIs() // Recargar KPIs cuando cambie un grupo
                            loadRecentActivity() // Recargar actividad
                        }
                    )
                    .subscribe()

                newChannels.push(matchGroupsChannel)

                // 2. Suscripción a transactions (para Ventas Totales)
                const transactionsChannel = supabase
                    .channel('seller-transactions')
                    .on(
                        'postgres_changes',
                        {
                            event: '*',
                            schema: 'public',
                            table: 'transactions',
                            filter: `match_group_id=in.(SELECT id FROM match_groups WHERE deal_id=in.(${dealIds.join(',')}))`
                        },
                        (payload) => {
                            console.log('Transaction changed:', payload)
                            loadKPIs() // Recargar KPIs cuando cambie una transacción
                        }
                    )
                    .subscribe()

                newChannels.push(transactionsChannel)

                // 3. Suscripción a match_group_members (para detectar cuando se unen usuarios)
                const membersChannel = supabase
                    .channel('seller-group-members')
                    .on(
                        'postgres_changes',
                        {
                            event: 'INSERT',
                            schema: 'public',
                            table: 'match_group_members'
                        },
                        async (payload) => {
                            // Verificar si el grupo pertenece a un deal del vendedor
                            const { data: group } = await supabase
                                .from('match_groups')
                                .select('deal_id, deals!inner(user_id)')
                                .eq('id', payload.new.group_id)
                                .single()

                            if (group && (group.deals as any)?.user_id === sellerId) {
                                loadRecentActivity()
                            }
                        }
                    )
                    .subscribe()

                newChannels.push(membersChannel)

                // 4. Suscripción a deal_interests (para actividad de intereses)
                const interestsChannel = supabase
                    .channel('seller-deal-interests')
                    .on(
                        'postgres_changes',
                        {
                            event: 'INSERT',
                            schema: 'public',
                            table: 'deal_interests',
                            filter: `deal_id=in.(${dealIds.join(',')})`
                        },
                        (payload) => {
                            console.log('New interest:', payload)
                            loadRecentActivity()
                        }
                    )
                    .subscribe()

                newChannels.push(interestsChannel)

                setChannels(newChannels)
            })

        // Cleanup: desuscribirse cuando el componente se desmonte
        return () => {
            newChannels.forEach(channel => {
                supabase.removeChannel(channel)
            })
        }
    }, [sellerId, loadKPIs, loadRecentActivity])

    return {
        kpis,
        recentActivity,
        loading,
        refresh: () => {
            loadKPIs()
            loadRecentActivity()
        }
    }
}

