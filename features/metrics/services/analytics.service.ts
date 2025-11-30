import { createClient } from '@/lib/supabase/client'

export const analyticsService = {
    async getSellerMetrics(sellerId: string) {
        const supabase = createClient()

        // Get all deals for the seller
        const { data: deals } = await supabase
            .from('deals')
            .select('id, title')
            .eq('user_id', sellerId)

        if (!deals?.length) return {
            totalViews: 0,
            totalClicks: 0,
            activeGroups: 0,
            completedGroups: 0,
            deals: []
        }

        const dealIds = deals.map(d => d.id)

        // Get activity stats (views/clicks)
        // Note: In a real app with millions of rows, we'd use a materialized view or RPC
        const { count: viewCount } = await supabase
            .from('user_activity')
            .select('*', { count: 'exact', head: true })
            .in('deal_id', dealIds)
            .eq('event_type', 'view_deal')

        const { count: clickCount } = await supabase
            .from('user_activity')
            .select('*', { count: 'exact', head: true })
            .in('deal_id', dealIds)
            .eq('event_type', 'click_deal')

        // Get group stats
        const { data: groups } = await supabase
            .from('match_groups')
            .select('status')
            .in('deal_id', dealIds)

        const activeGroups = groups?.filter(g => g.status === 'open').length || 0
        const completedGroups = groups?.filter(g => g.status === 'completed').length || 0

        return {
            totalViews: viewCount || 0,
            totalClicks: clickCount || 0,
            activeGroups,
            completedGroups,
            deals: deals
        }
    },

    async getDealInsights(dealId: string) {
        // Mock AI insights for now, as we don't have the AI backend connected yet
        return [
            {
                type: 'success',
                message: 'Tu oferta tiene un 20% más de clics los viernes por la noche.'
            },
            {
                type: 'warning',
                message: 'El ratio de conversión es bajo. Considera mejorar la descripción.'
            },
            {
                type: 'info',
                message: 'Los grupos de 3 personas se completan más rápido en esta categoría.'
            }
        ]
    }
}
