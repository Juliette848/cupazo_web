'use client'

import { useState, useEffect } from "react"
import { AdministratorSidebar } from "@/components/administrator/administrator-sidebar"
import { ModeToggle } from "@/components/mode-toggle"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/features/auth/hooks/useAuth"

export default function SellerLayoutClient({
    children,
}: {
    children: React.ReactNode
}) {
    const [isCollapsed, setIsCollapsed] = useState(false)
    const { user, profile } = useAuth()
    const [displayName, setDisplayName] = useState("Emprendedor")

    useEffect(() => {
        if (profile?.name) {
            setDisplayName(profile.name)
        } else if (user?.email) {
            setDisplayName(user.email.split('@')[0])
        }
    }, [user, profile])

    return (
        <div className="flex h-screen overflow-hidden">
            <AdministratorSidebar
                adminNombre={displayName}
                isCollapsed={isCollapsed}
                onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 lg:h-[60px]">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="mr-2"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                    <div className="flex-1">
                        <h1 className="font-semibold text-lg">Panel del Emprendedor</h1>
                    </div>
                    <ModeToggle />
                </header>
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
