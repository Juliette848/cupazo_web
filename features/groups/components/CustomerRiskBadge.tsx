import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react"

interface CustomerRiskBadgeProps {
    score: number | null
}

export function CustomerRiskBadge({ score }: CustomerRiskBadgeProps) {
    if (score === null) return <Badge variant="outline">N/A</Badge>

    if (score >= 4) {
        return (
            <Badge className="bg-green-500 hover:bg-green-600 gap-1">
                <CheckCircle className="h-3 w-3" />
                Confiable ({score})
            </Badge>
        )
    }

    if (score >= 3) {
        return (
            <Badge variant="secondary" className="gap-1">
                <AlertTriangle className="h-3 w-3" />
                Regular ({score})
            </Badge>
        )
    }

    return (
        <Badge variant="destructive" className="gap-1">
            <ShieldAlert className="h-3 w-3" />
            Riesgo ({score})
        </Badge>
    )
}
