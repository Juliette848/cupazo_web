import { useState, useEffect } from 'react'
import { authService } from '../services/auth.service'
import { Database } from '@/types/database.types'

type UserProfile = Database['public']['Tables']['users']['Row']

export function useAuth() {
    const [user, setUser] = useState<any | null>(null)
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadUser = async () => {
            try {
                const currentUser = await authService.getCurrentUser()
                setUser(currentUser)

                if (currentUser) {
                    const { data } = await authService.getUserProfile(currentUser.id)
                    if (data) {
                        setProfile(data)
                    } else {
                        // Profile doesn't exist, create it
                        const newProfile = {
                            id: currentUser.id,
                            email: currentUser.email,
                            name: currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0] || 'Usuario',
                            role: 'seller' as const,
                            created_at: new Date().toISOString(),
                        }
                        const { data: createdProfile, error: createError } = await authService.createUserProfile(newProfile)

                        if (createError) {
                            console.error('Error creating profile:', createError)
                        } else {
                            setProfile(createdProfile)
                        }
                    }
                }
            } catch (error) {
                console.error('Error loading user:', error)
            } finally {
                setLoading(false)
            }
        }

        loadUser()
    }, [])

    const login = async () => {
        return authService.loginWithGoogle()
    }

    const logout = async () => {
        await authService.logout()
        setUser(null)
        setProfile(null)
    }

    return {
        user,
        profile,
        loading,
        login,
        logout,
        isAuthenticated: !!user
    }
}
