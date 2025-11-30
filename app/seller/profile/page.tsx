'use client'

import { BusinessProfileForm } from "@/features/profile/components/BusinessProfileForm"

export default function SellerProfilePage() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Perfil de Negocio</h3>
                <p className="text-sm text-muted-foreground">
                    Gestiona la información pública de tu negocio y tus datos de contacto.
                </p>
            </div>
            <div className="p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
                <BusinessProfileForm />
            </div>
        </div>
    )
}
