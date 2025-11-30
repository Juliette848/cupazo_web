
import { MatchKanban } from '@/features/matches/components/MatchKanban'

export default function MatchesPage() {
    return (
        <div className="space-y-6 h-full flex flex-col">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Gestor de Matches</h1>
                <p className="text-muted-foreground">
                    Monitorea en tiempo real cómo se forman los grupos y el estado de las órdenes.
                </p>
            </div>

            <div className="flex-1 min-h-0">
                <MatchKanban />
            </div>
        </div>
    )
}
