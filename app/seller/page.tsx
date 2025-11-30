'use client'

import { useAuth } from '@/features/auth/hooks/useAuth'
import { useRealtimeDashboard } from '@/features/dashboard/hooks/useRealtimeDashboard'
import { DealList } from '@/features/deals/components/DealList'
import { SmartSuggestions } from '@/features/ai/components/SmartSuggestions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Loader } from '@/components/ui/loader'
import { DollarSign, Users, Package, RefreshCw } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

export default function SellerDashboard() {
    const { user } = useAuth()
    const { kpis, recentActivity, loading } = useRealtimeDashboard(user?.id || null)

    if (loading) return <div className="flex h-[50vh] items-center justify-center"><Loader text="Cargando Torre de Control..." /></div>

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Torre de Control</h2>
                    <p className="text-muted-foreground">Resumen en tiempo real de tu operación.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button asChild>
                        <Link href="/seller/deals">Nueva Oferta</Link>
                    </Button>
                </div>
            </div>

            {/* Smart Suggestions */}
            <SmartSuggestions />

            {/* Real-time KPIs */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">S/ {kpis?.totalSales?.toFixed(2) || '0.00'}</div>
                        <p className="text-xs text-muted-foreground">
                            +0% desde ayer (Simulado)
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Matches Activos</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{kpis?.activeMatches || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            Grupos formándose ahora
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Por Despachar</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{kpis?.toDispatch || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            Órdenes pagadas listas
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Activity Feed en Tiempo Real */}
                <Card className="col-span-3">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-semibold">Actividad Reciente</CardTitle>
                        <RefreshCw className="h-4 w-4 text-muted-foreground animate-spin" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto">
                            {recentActivity.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-8">
                                    No hay actividad reciente
                                </p>
                            ) : (
                                recentActivity.map((activity) => {
                                    const getActivityIcon = () => {
                                        switch (activity.type) {
                                            case 'match':
                                                return <div className="h-2 w-2 rounded-full bg-blue-500" />
                                            case 'group_completed':
                                                return <div className="h-2 w-2 rounded-full bg-green-500" />
                                            case 'interest':
                                                return <div className="h-2 w-2 rounded-full bg-yellow-500" />
                                            case 'transaction':
                                                return <div className="h-2 w-2 rounded-full bg-emerald-500" />
                                            default:
                                                return <div className="h-2 w-2 rounded-full bg-gray-500" />
                                        }
                                    }

                                    const getActivityMessage = () => {
                                        if (activity.message) return activity.message
                                        switch (activity.type) {
                                            case 'match':
                                                return `Nuevo grupo formándose${activity.dealTitle ? ` en "${activity.dealTitle}"` : ''}`
                                            case 'group_completed':
                                                return `Grupo completado exitosamente${activity.dealTitle ? ` en "${activity.dealTitle}"` : ''}`
                                            case 'interest':
                                                return `${activity.userName || 'Usuario'} mostró interés${activity.dealTitle ? ` en "${activity.dealTitle}"` : ''}`
                                            default:
                                                return 'Nueva actividad'
                                        }
                                    }

                                    return (
                                        <div key={activity.id} className="flex items-start gap-3 text-sm">
                                            {getActivityIcon()}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-foreground">
                                                    {getActivityMessage()}
                                                </p>
                                            </div>
                                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                                                {formatDistanceToNow(new Date(activity.timestamp), {
                                                    addSuffix: true,
                                                    locale: es
                                                })}
                                            </span>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </CardContent>
                </Card>

                <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow">
                    <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="font-semibold leading-none tracking-tight">Ofertas Recientes</h3>
                    </div>
                    <div className="p-6 pt-0">
                        <DealList />
                    </div>
                </div>
            </div>
        </div>
    )
}
