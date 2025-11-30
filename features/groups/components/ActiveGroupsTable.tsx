'use client'

import { useGroups } from '../hooks/useGroups'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Loader } from '@/components/ui/loader'

export function ActiveGroupsTable() {
    const { groups, loading } = useGroups()

    if (loading) {
        return <div className="flex py-8 justify-center"><Loader text="Cargando grupos..." /></div>
    }

    if (groups.length === 0) {
        return (
            <div className="text-center p-8 border rounded-lg bg-muted/10">
                <p className="text-muted-foreground">No hay grupos activos en este momento.</p>
            </div>
        )
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Oferta</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Integrantes</TableHead>
                        <TableHead>Creado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {groups.map((group) => (
                        <TableRow key={group.id}>
                            <TableCell className="font-medium">
                                {group.deals?.title || 'Oferta eliminada'}
                            </TableCell>
                            <TableCell>
                                <Badge variant={
                                    group.status === 'completed' ? 'default' :
                                        group.status === 'cancelled' ? 'destructive' : 'secondary'
                                }>
                                    {group.status === 'open' ? 'Abierto' :
                                        group.status === 'completed' ? 'Completado' :
                                            group.status === 'cancelled' ? 'Cancelado' : group.status}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {group.match_group_members?.[0]?.count || 0} / {group.max_group_size}
                            </TableCell>
                            <TableCell>
                                {format(new Date(group.created_at), "d MMM yyyy, HH:mm", { locale: es })}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon">
                                    <Eye className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
