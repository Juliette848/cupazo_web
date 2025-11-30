import { useState, useEffect, useCallback } from 'react'
import { groupsService } from '../services/groups.service'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { toast } from 'sonner'

export function useGroups() {
    const { user } = useAuth()
    const [groups, setGroups] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const loadGroups = useCallback(async () => {
        if (!user) return
        try {
            setLoading(true)
            const { data, error } = await groupsService.getSellerGroups(user.id)
            if (error) throw error
            setGroups(data || [])
        } catch (error) {
            console.error('Error loading groups:', error)
            toast.error('Error al cargar los grupos')
        } finally {
            setLoading(false)
        }
    }, [user])

    useEffect(() => {
        loadGroups()
    }, [loadGroups])

    return {
        groups,
        loading,
        refreshGroups: loadGroups
    }
}
