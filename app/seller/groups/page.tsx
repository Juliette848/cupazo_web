'use client'

import { ActiveGroupsTable } from "@/features/groups/components/ActiveGroupsTable"

export default function GroupsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Grupos Activos</h2>
                    <p className="text-muted-foreground">
                        Monitorea el estado de los grupos colaborativos en tiempo real.
                    </p>
                </div>
            </div>

            <ActiveGroupsTable />
        </div>
    )
}
