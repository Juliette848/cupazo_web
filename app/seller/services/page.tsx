
'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Camera, CheckCircle2, Megaphone, Star } from 'lucide-react'

const SERVICES = [
    {
        id: 1,
        title: 'Fotografía Profesional',
        description: 'Sesión de fotos para 5 productos. Aumenta tus clicks en un 40%.',
        price: 150,
        icon: Camera,
        badge: 'Popular'
    },
    {
        id: 2,
        title: 'Verificación de Negocio',
        description: 'Obtén el check azul de "Negocio Verificado" y genera más confianza.',
        price: 50,
        icon: CheckCircle2,
        badge: 'Esencial'
    },
    {
        id: 3,
        title: 'Pack Redes Sociales',
        description: '3 diseños de posts + 1 reel para promocionar tus ofertas.',
        price: 200,
        icon: Megaphone,
        badge: 'Nuevo'
    },
    {
        id: 4,
        title: 'Destacado Premium',
        description: 'Aparece en el carrusel principal de la app por 7 días.',
        price: 100,
        icon: Star,
        badge: 'Ventas'
    }
]

export default function ServicesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Marketplace de Servicios</h1>
                <p className="text-muted-foreground">Potencia tu negocio con servicios de expertos.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((service) => (
                    <Card key={service.id} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-primary/10 rounded-lg w-fit">
                                    <service.icon className="h-6 w-6 text-primary" />
                                </div>
                                {service.badge && (
                                    <Badge variant="secondary">{service.badge}</Badge>
                                )}
                            </div>
                            <CardTitle className="mt-4">{service.title}</CardTitle>
                            <CardDescription>{service.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="text-2xl font-bold">S/ {service.price.toFixed(2)}</div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Contratar Servicio</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
