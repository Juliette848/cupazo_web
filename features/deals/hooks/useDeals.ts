import { useState, useEffect, useCallback } from 'react'
import { dealsService } from '../services/deals.service'
import { Database } from '@/types/database.types'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { toast } from 'sonner'

type Deal = Database['public']['Tables']['deals']['Row']

export function useDeals() {
    const { user } = useAuth()
    const [deals, setDeals] = useState<Deal[]>([])
    const [loading, setLoading] = useState(true)

    const loadDeals = useCallback(async () => {
        if (!user) return
        try {
            setLoading(true)
            const { data, error } = await dealsService.getDealsBySeller(user.id)
            if (error) throw error
            setDeals(data || [])
        } catch (error) {
            console.error('Error loading deals:', error)
            toast.error('Error al cargar las ofertas')
        } finally {
            setLoading(false)
        }
    }, [user])

    useEffect(() => {
        loadDeals()
    }, [loadDeals])

    const createDeal = async (dealData: any) => {
        if (!user) return
        try {
            const { data, error } = await dealsService.createDeal({
                ...dealData,
                user_id: user.id,
            })
            if (error) throw error
            setDeals([data, ...deals])
            toast.success('Oferta creada exitosamente')
            return data
        } catch (error) {
            console.error('Error creating deal:', error)
            toast.error('Error al crear la oferta')
            throw error
        }
    }

    const updateDeal = async (id: string, updates: any) => {
        try {
            const { data, error } = await dealsService.updateDeal(id, updates)
            if (error) throw error
            setDeals(deals.map(d => d.id === id ? data : d))
            toast.success('Oferta actualizada')
        } catch (error) {
            console.error('Error updating deal:', error)
            toast.error('Error al actualizar la oferta')
        }
    }

    const deleteDeal = async (id: string) => {
        try {
            const { error } = await dealsService.deleteDeal(id)
            if (error) throw error
            setDeals(deals.filter(d => d.id !== id))
            toast.success('Oferta eliminada')
        } catch (error) {
            console.error('Error deleting deal:', error)
            toast.error('Error al eliminar la oferta')
        }
    }

    return {
        deals,
        loading,
        createDeal,
        updateDeal,
        deleteDeal,
        refreshDeals: loadDeals
    }
}
