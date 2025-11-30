import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database.types'

type Deal = Database['public']['Tables']['deals']['Row']
type DealInsert = Database['public']['Tables']['deals']['Insert']
type DealUpdate = Database['public']['Tables']['deals']['Update']

export const dealsService = {
    async getDealsBySeller(sellerId: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('deals')
            .select('*')
            .eq('user_id', sellerId)
            .order('created_at', { ascending: false })

        return { data, error }
    },

    async getDealById(dealId: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('deals')
            .select('*')
            .eq('id', dealId)
            .single()

        return { data, error }
    },

    async createDeal(deal: DealInsert) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('deals')
            .insert(deal)
            .select()
            .single()

        return { data, error }
    },

    async updateDeal(dealId: string, updates: DealUpdate) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('deals')
            .update(updates)
            .eq('id', dealId)
            .select()
            .single()

        return { data, error }
    },

    async deleteDeal(dealId: string) {
        const supabase = createClient()
        const { error } = await supabase
            .from('deals')
            .delete()
            .eq('id', dealId)

        return { error }
    },

    async uploadDealImage(file: File) {
        const supabase = createClient()
        const fileExt = file.name.split('.').pop()
        const fileName = `${Math.random()}.${fileExt}`
        const filePath = `deal-images/${fileName}`

        const { error: uploadError } = await supabase.storage
            .from('deals')
            .upload(filePath, file)

        if (uploadError) {
            return { error: uploadError }
        }

        const { data } = supabase.storage.from('deals').getPublicUrl(filePath)
        return { url: data.publicUrl }
    }
}
