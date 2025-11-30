
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database.types'

export type MatchGroupWithDetails = Database['public']['Tables']['match_groups']['Row'] & {
    deal: Database['public']['Tables']['deals']['Row']
    members: (Database['public']['Tables']['match_group_members']['Row'] & {
        user: Database['public']['Tables']['users']['Row']
    })[]
}

export const matchesService = {
    async getSellerMatches(sellerId: string) {
        const supabase = createClient()

        // Fetch deals created by the seller first
        const { data: deals } = await supabase
            .from('deals')
            .select('id')
            .eq('user_id', sellerId)

        if (!deals || deals.length === 0) return { data: [], error: null }

        const dealIds = deals.map(d => d.id)

        // Fetch groups associated with those deals
        const { data, error } = await supabase
            .from('match_groups')
            .select(`
                *,
                deal:deals(*),
                members:match_group_members(
                    *,
                    user:users(*)
                )
            `)
            .in('deal_id', dealIds)
            .order('created_at', { ascending: false })

        return { data: data as MatchGroupWithDetails[], error }
    }
}
