'use client'

import { DealList } from "@/features/deals/components/DealList"
import { DealForm } from "@/features/deals/components/DealForm"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"
import { useState } from "react"

export default function DealsPage() {
    const [open, setOpen] = useState(false)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Mis Ofertas</h2>
                    <p className="text-muted-foreground">
                        Gestiona y crea nuevas promociones para tus clientes.
                    </p>
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Nueva Oferta
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Crear Nueva Oferta</DialogTitle>
                            <DialogDescription>
                                Completa los detalles para publicar tu promoción.
                            </DialogDescription>
                        </DialogHeader>
                        <DealForm onSuccess={() => setOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>

            <DealList />
        </div>
    )
}
