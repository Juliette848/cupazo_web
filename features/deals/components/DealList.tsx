'use client'

import { useDeals } from '../hooks/useDeals'
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from 'lucide-react'
import Image from 'next/image'
import { Loader } from '@/components/ui/loader'

export function DealList() {
    const { deals, loading, deleteDeal } = useDeals()

    if (loading) {
        return <div className="flex py-8 justify-center"><Loader text="Cargando ofertas..." /></div>
    }

    if (deals.length === 0) {
        return (
            <div className="text-center p-8 border rounded-lg bg-muted/10">
                <p className="text-muted-foreground">No tienes ofertas activas.</p>
                <Button className="mt-4">Crear mi primera oferta</Button>
            </div>
        )
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Imagen</TableHead>
                        <TableHead>Título</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {deals.map((deal) => (
                        <TableRow key={deal.id}>
                            <TableCell>
                                {deal.image_url && (
                                    <Image
                                        src={deal.image_url}
                                        alt={deal.title}
                                        width={50}
                                        height={50}
                                        className="rounded-md object-cover"
                                    />
                                )}
                            </TableCell>
                            <TableCell className="font-medium">{deal.title}</TableCell>
                            <TableCell>
                                <Badge variant="outline">{deal.type}</Badge>
                            </TableCell>
                            <TableCell>S/ {deal.price}</TableCell>
                            <TableCell>
                                <Badge variant={deal.active ? "default" : "secondary"}>
                                    {deal.active ? 'Activa' : 'Pausada'}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button variant="ghost" size="icon">
                                    <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => {
                                        if (confirm('¿Estás seguro de eliminar esta oferta?')) {
                                            deleteDeal(deal.id)
                                        }
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
