'use client'

import { useState } from 'react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { authService } from '@/features/auth/services/auth.service'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export function BusinessProfileForm() {
    const { user, profile } = useAuth()
    const [loading, setLoading] = useState(false)

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!user) return

        setLoading(true)
        const formData = new FormData(event.currentTarget)
        const updates = {
            name: formData.get('name') as string,
            city: formData.get('city') as string,
            address: formData.get('address') as string,
        }

        try {
            const { error } = await authService.updateUserProfile(user.id, updates)
            if (error) throw error
            toast.success('Perfil actualizado correctamente')
        } catch (error) {
            toast.error('Error al actualizar el perfil')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Nombre de la Tienda / Marca</Label>
                <Input
                    id="name"
                    name="name"
                    defaultValue={profile?.name || ''}
                    placeholder="Ej. Restaurante El Buen Sabor"
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="city">Ciudad</Label>
                <Input
                    id="city"
                    name="city"
                    defaultValue={profile?.city || ''}
                    placeholder="Ej. Lima"
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="address">Dirección Comercial</Label>
                <Input
                    id="address"
                    name="address"
                    defaultValue={profile?.address || ''}
                    placeholder="Av. Principal 123"
                    required
                />
            </div>

            <Button type="submit" disabled={loading}>
                {loading ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
        </form>
    )
}
