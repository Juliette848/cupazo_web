'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function SellerSettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Configuración</h3>
                <p className="text-sm text-muted-foreground">
                    Administra las preferencias de tu cuenta y notificaciones.
                </p>
            </div>
            <Separator />

            <div className="space-y-8">
                <div className="space-y-4">
                    <h4 className="text-sm font-medium">Notificaciones</h4>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Alertas de Grupos</Label>
                            <p className="text-sm text-muted-foreground">
                                Recibe notificaciones cuando un grupo se complete.
                            </p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Resumen Semanal</Label>
                            <p className="text-sm text-muted-foreground">
                                Recibe un reporte de tus ventas por correo.
                            </p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </div>

                <Separator />

                <div className="space-y-4">
                    <h4 className="text-sm font-medium">Seguridad</h4>
                    <div className="grid gap-2">
                        <Label htmlFor="current-password">Contraseña Actual</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="new-password">Nueva Contraseña</Label>
                        <Input id="new-password" type="password" />
                    </div>
                    <Button>Actualizar Contraseña</Button>
                </div>
            </div>
        </div>
    )
}
