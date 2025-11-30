import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp, AlertTriangle } from "lucide-react"

interface Insight {
    type: string
    message: string
}

interface InsightsPanelProps {
    insights: Insight[]
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
    return (
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Insights de IA
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {insights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-4 rounded-lg border p-3">
                            {insight.type === 'success' && <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />}
                            {insight.type === 'warning' && <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />}
                            {insight.type === 'info' && <Lightbulb className="h-5 w-5 text-blue-500 mt-0.5" />}

                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">
                                    {insight.type === 'success' ? 'Oportunidad Detectada' :
                                        insight.type === 'warning' ? 'Atención Requerida' : 'Sugerencia'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {insight.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
