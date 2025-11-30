import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MousePointerClick, Eye, CheckCircle } from "lucide-react"

interface MetricsSummaryProps {
    metrics: {
        totalViews: number
        totalClicks: number
        activeGroups: number
        completedGroups: number
    }
}

export function MetricsSummary({ metrics }: MetricsSummaryProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Vistas Totales
                    </CardTitle>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.totalViews}</div>
                    <p className="text-xs text-muted-foreground">
                        +20.1% desde el mes pasado
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Clics en Ofertas
                    </CardTitle>
                    <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.totalClicks}</div>
                    <p className="text-xs text-muted-foreground">
                        +15% conversión
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Grupos Activos
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.activeGroups}</div>
                    <p className="text-xs text-muted-foreground">
                        Formándose ahora mismo
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Ventas Completadas
                    </CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{metrics.completedGroups}</div>
                    <p className="text-xs text-muted-foreground">
                        Grupos exitosos
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
