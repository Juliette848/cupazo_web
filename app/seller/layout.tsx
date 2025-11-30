import { Metadata } from "next"
import SellerLayoutClient from "./SellerLayoutClient"

export const metadata: Metadata = {
    title: "Panel Emprendedor | Cupazo",
    description: "Gestiona tu negocio en Cupazo",
}

export default function SellerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SellerLayoutClient>
            {children}
        </SellerLayoutClient>
    )
}
