import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database.types'

type MatchGroup = Database['public']['Tables']['match_groups']['Row']
type MatchGroupMember = Database['public']['Tables']['match_group_members']['Row']

export const groupsService = {
    async getSellerGroups(sellerId: string) {
        const supabase = createClient()

        // First get the seller's deals
        const { data: deals } = await supabase
            .from('deals')
            .select('id, title')
            .eq('user_id', sellerId)

        if (!deals?.length) return { data: [], error: null }

        const dealIds = deals.map(d => d.id)

        // Get groups associated with those deals
        const { data: groups, error } = await supabase
            .from('match_groups')
            .select(`
        *,
        deals (
          title,
          image_url
        ),
        match_group_members (
          count
        )
      `)
            .in('deal_id', dealIds)
            .order('created_at', { ascending: false })

        return { data: groups, error }
    },

    async getGroupDetails(groupId: string) {
        const supabase = createClient()

        const { data: group, error } = await supabase
            .from('match_groups')
            .select(`
        *,
        deals (
          title,
          price,
          type
        ),
        match_group_members (
          *,
          users (
            name,
            email,
            reliability_score,
            city
          )
        )
      `)
            .eq('id', groupId)
            .single()

        return { data: group, error }
    },

    async updateGroupStatus(groupId: string, status: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('match_groups')
            .update({ status })
            .eq('id', groupId)
            .select()
            .single()

        return { data, error }
    }
}
