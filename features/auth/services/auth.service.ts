import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database.types'

type User = Database['public']['Tables']['users']['Row']

export const authService = {
    async loginWithGoogle() {
        const supabase = createClient()
        return supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
            },
        })
    },

    async logout() {
        const supabase = createClient()
        return supabase.auth.signOut()
    },

    async getCurrentUser() {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        return user
    },

    async getUserProfile(userId: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .maybeSingle()

        return { data, error }
    },

    async updateUserProfile(userId: string, updates: Partial<User>) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', userId)
            .select()
            .single()

        return { data, error }
    },

    async createUserProfile(profile: Database['public']['Tables']['users']['Insert']) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('users')
            .insert(profile)
            .select()
            .single()

        return { data, error }
    }
}
