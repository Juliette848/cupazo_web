
import { createClient } from '@/lib/supabase/client'

export interface DashboardKPIs {
    totalSales: number
    activeMatches: number
    toDispatch: number
}

export const dashboardService = {
    async getSellerKPIs(sellerId: string): Promise<{ data: DashboardKPIs | null, error: any }> {
        const supabase = createClient()

        try {
            // 1. Get seller's deals
            const { data: deals, error: dealsError } = await supabase
                .from('deals')
                .select('id')
                .eq('user_id', sellerId)

            if (dealsError || !deals || deals.length === 0) {
                return {
                    data: { totalSales: 0, activeMatches: 0, toDispatch: 0 },
                    error: dealsError
                }
            }

            const dealIds = deals.map(d => d.id)

            // 2. Get Active Matches (grupos abiertos o llenos)
            const { count: activeMatchesCount, error: matchesError } = await supabase
                .from('match_groups')
                .select('*', { count: 'exact', head: true })
                .in('deal_id', dealIds)
                .in('status', ['open', 'full'])

            // 3. Get To Dispatch (grupos con transacciones pagadas pero no completados)
            // Primero obtenemos los grupos con transacciones pagadas
            const { data: groups } = await supabase
                .from('match_groups')
                .select('id')
                .in('deal_id', dealIds)
                .neq('status', 'completed')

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
                    toDispatchCount = paidGroupIds.length
                }
            }

            // 4. Get Total Sales (sum of transactions for these deals)
            // Necesitamos hacer JOIN con match_groups para filtrar por deal_id del vendedor
            const { data: transactions, error: transError } = await supabase
                .from('transactions')
                .select(`
                    amount_total,
                    match_group_id,
                    match_groups!inner(deal_id)
                `)
                .eq('payment_status', 'paid')
                .in('match_groups.deal_id', dealIds)

            let totalSales = 0
            if (transactions && !transError) {
                totalSales = transactions.reduce((sum, t) => sum + (Number(t.amount_total) || 0), 0)
            }

            return {
                data: {
                    totalSales: totalSales,
                    activeMatches: activeMatchesCount || 0,
                    toDispatch: toDispatchCount
                },
                error: matchesError || transError
            }

        } catch (error) {
            console.error('Error fetching KPIs:', error)
            return { data: null, error }
        }
    }
}
