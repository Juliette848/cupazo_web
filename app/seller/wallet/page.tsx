
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { DollarSign, ArrowUpRight, Download } from 'lucide-react'

// Mock Data for Hackathon Demo
const TRANSACTIONS = [
    { id: 'TX-001', date: '2023-11-28', description: 'Match: 2x1 Hamburguesas', amount: 40.00, fee: 4.00, logistics: 0, net: 36.00, status: 'completed' },
    { id: 'TX-002', date: '2023-11-28', description: 'Match: 2x1 Hamburguesas', amount: 40.00, fee: 4.00, logistics: 0, net: 36.00, status: 'completed' },
    { id: 'TX-003', date: '2023-11-29', description: 'Match: 3x2 Pizzas', amount: 90.00, fee: 9.00, logistics: 0, net: 81.00, status: 'pending' },
]

export default function WalletPage() {
    const totalBalance = TRANSACTIONS.filter(t => t.status === 'completed').reduce((acc, curr) => acc + curr.net, 0)
    const pendingBalance = TRANSACTIONS.filter(t => t.status === 'pending').reduce((acc, curr) => acc + curr.net, 0)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Billetera & Finanzas</h1>
                    <p className="text-muted-foreground">Gestiona tus ingresos y retiros.</p>
                </div>
                <Button>
                    <ArrowUpRight className="mr-2 h-4 w-4" />
                    Solicitar Retiro
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Saldo Disponible</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">S/ {totalBalance.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">Listo para retirar</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">En Proceso</CardTitle>
                        <DollarSign className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">S/ {pendingBalance.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">Se libera en 24h</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Retiros Totales</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">S/ 1,250.00</div>
                        <p className="text-xs text-muted-foreground">Último mes</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Transacciones Recientes</CardTitle>
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" /> Exportar
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Descripción</TableHead>
                                <TableHead className="text-right">Monto</TableHead>
                                <TableHead className="text-right">Comisión (10%)</TableHead>
                                <TableHead className="text-right">Neto</TableHead>
                                <TableHead className="text-center">Estado</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {TRANSACTIONS.map((tx) => (
                                <TableRow key={tx.id}>
                                    <TableCell className="font-medium">{tx.id}</TableCell>
                                    <TableCell>{tx.date}</TableCell>
                                    <TableCell>{tx.description}</TableCell>
                                    <TableCell className="text-right">S/ {tx.amount.toFixed(2)}</TableCell>
                                    <TableCell className="text-right text-red-500">- S/ {tx.fee.toFixed(2)}</TableCell>
                                    <TableCell className="text-right font-bold text-green-600">S/ {tx.net.toFixed(2)}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={tx.status === 'completed' ? 'default' : 'secondary'}>
                                            {tx.status === 'completed' ? 'Completado' : 'Pendiente'}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
