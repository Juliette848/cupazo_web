import { Metadata } from "next"
import { SellerLoginForm } from "@/features/auth/components/SellerLoginForm"
import Image from "next/image"

export const metadata: Metadata = {
    title: "Login Emprendedor | Cupazo",
    description: "Acceso para emprendedores y vendedores de Cupazo",
}

export default function SellerLoginPage() {
    return (
        <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-zinc-900" />
                <div className="relative z-20 flex items-center text-lg font-medium">
                    <Image
                        src="/logo_app.png"
                        alt="Cupazo Logo"
                        width={40}
                        height={40}
                        className="mr-2"
                    />
                    Cupazo Sellers
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;Gestionar mis ofertas en Cupazo ha incrementado mis ventas un 40% en el primer mes.&rdquo;
                        </p>
                        <footer className="text-sm">Sofia Davis</footer>
                    </blockquote>
                </div>
            </div>
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <SellerLoginForm />
                    <p className="px-8 text-center text-sm text-muted-foreground">
                        Al continuar, aceptas nuestros{" "}
                        <a href="/terms" className="underline underline-offset-4 hover:text-primary">
                            Términos de Servicio
                        </a>{" "}
                        y{" "}
                        <a href="/privacy" className="underline underline-offset-4 hover:text-primary">
                            Política de Privacidad
                        </a>
                        .
                    </p>
                </div>
            </div>
        </div>
    )
}
