"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import * as z from "zod";

import { login, type LoginResult } from "@/app/actions";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import logoApp from "@/assets/logo_app.png";
import background1 from "@/assets/background1.png";
import background2 from "@/assets/background2.png";

// Schema de validación
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El email es requerido")
    .email("Por favor ingresa un email válido"),
  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const BACKGROUND_IMAGES = [background1, background2];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const supabase = createClient();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (data: LoginFormValues) => {
    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("password", data.password);

      const result: LoginResult = await login(formData);

      if (result.success) {
        toast.success("¡Bienvenido de nuevo!", {
          description: `Redirigiendo a tu ${result.isAdmin ? "panel de administración" : "tablero"}...`,
        });

        router.refresh();
        router.push(result.redirectTo);
      } else {
        toast.error("Error al iniciar sesión", {
          description: result.error,
        });
        form.setError("root", {
          message: result.error,
        });
      }
    } catch (error) {
      console.error("Error durante el login:", error);
      toast.error("Ocurrió un error", {
        description: "Por favor intenta de nuevo más tarde",
      });
    }
  };

  return (
    <main className="flex min-h-screen">
      {/* Sección Izquierda - Promocional */}
      <div className="hidden lg:flex lg:w-2/3 relative overflow-hidden bg-black">
        {/* Background Slideshow */}
        {BACKGROUND_IMAGES.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentBgIndex ? "opacity-100" : "opacity-0"
              }`}
          >
            <Image
              src={bg}
              alt={`Background ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
              quality={100}
            />
            {/* Overlay Gradient per image to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          </div>
        ))}

        <div className="relative z-20 flex flex-col justify-center px-16 py-20 text-white w-full h-full">
          <div className="space-y-8 max-w-2xl">
            <div className="space-y-6">
              <h1 className="text-5xl xl:text-7xl font-bold leading-tight tracking-tight text-white drop-shadow-lg">
                Conectamos <br />
                <span className="text-[#FFC800]">tus ofertas</span> <br />
                al futuro
              </h1>
              <div className="w-24 h-1.5 bg-[#FFC800] rounded-full" />
            </div>

            <div className="space-y-4">
              <p className="text-2xl xl:text-3xl font-medium text-white/90 leading-snug">
                Acceso exclusivo para tu equipo
              </p>
              <p className="text-lg text-white/70 leading-relaxed max-w-lg">
                Optimiza tus ventas, gestiona grupos de compra y mantén el control de tu
                operación desde un solo lugar. Tecnología y eficiencia para potenciar tu
                negocio.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección Derecha - Formulario de Login */}
      <div className="flex-1 lg:w-1/3 flex items-center justify-center bg-background p-6 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo y Título */}
          <div className="space-y-4 text-center">
            <div className="flex justify-center">
              <Image
                src={logoApp}
                alt="Cupazo Logo"
                width={80}
                height={80}
                priority
                className="object-contain drop-shadow-sm rounded-full"
              />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Cupazo
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                Gestiona ofertas, grupos y métricas de venta desde un solo panel.
              </p>
            </div>
          </div>

          {/* Formulario de Login */}
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
            {/* Campo Email */}
            <div className="space-y-2">
              <Label
                htmlFor="login-email"
                className="text-sm font-medium text-foreground"
              >
                Correo electrónico o Usuario *
              </Label>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="space-y-1">
                    <Input
                      {...field}
                      id="login-email"
                      type="email"
                      placeholder="Correo electrónico o Usuario"
                      autoComplete="email"
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.error ? "login-email-error" : undefined
                      }
                      className="h-10 text-sm"
                    />
                    {fieldState.error && (
                      <p
                        id="login-email-error"
                        className="text-xs text-destructive mt-1 animate-in fade-in duration-200"
                        role="alert"
                      >
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
            </div>

            {/* Campo Contraseña */}
            <div className="space-y-2">
              <Label
                htmlFor="login-password"
                className="text-sm font-medium text-foreground"
              >
                Contraseña *
              </Label>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="space-y-1">
                    <div className="relative">
                      <Input
                        {...field}
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Contraseña"
                        autoComplete="current-password"
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.error ? "login-password-error" : undefined
                        }
                        className="h-10 text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={handleTogglePassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 rounded-sm p-1"
                        aria-label={
                          showPassword
                            ? "Ocultar contraseña"
                            : "Mostrar contraseña"
                        }
                        tabIndex={0}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {fieldState.error && (
                      <p
                        id="login-password-error"
                        className="text-xs text-destructive mt-1 animate-in fade-in duration-200"
                        role="alert"
                      >
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
            </div>

            {/* Recordarme y Olvidé mi Contraseña */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 group">
                <Controller
                  name="rememberMe"
                  control={form.control}
                    render={({ field }) => (
                    <Checkbox
                      id="remember-me"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                        className="h-4 w-4 transition-all duration-200 group-hover:scale-110"
                    />
                  )}
                />
                <Label
                  htmlFor="remember-me"
                  className="text-xs font-normal cursor-pointer text-foreground select-none transition-colors duration-200 group-hover:text-foreground/80"
                >
                  Recordarme
                </Label>
              </div>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#ff6b6b] hover:underline transition-all duration-200 hover:text-[#ff5252] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b6b]/50 focus-visible:ring-offset-1 rounded-sm px-1"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {/* Mensaje de Error */}
            {form.formState.errors.root && (
              <div
                className="p-2.5 rounded-sm bg-destructive/10 border border-destructive/20 animate-in fade-in slide-in-from-top-2 duration-200"
                role="alert"
              >
                <p className="text-xs text-destructive">
                  {form.formState.errors.root.message}
                </p>
              </div>
            )}

            {/* Botón de Envío */}
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full h-10 text-sm font-semibold tracking-wide mt-6 rounded-sm transition-all duration-200"
            >
              {form.formState.isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Iniciando sesión...
                </span>
              ) : (
                "INICIAR SESIÓN"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink px-4 text-xs text-muted-foreground">
              o continúa con
            </span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          {/* Botón de Google */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-10 text-sm font-medium rounded-sm transition-all duration-200 hover:bg-accent"
            onClick={async () => {
              const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                  redirectTo: `${window.location.origin}/auth/callback`,
                },
              })
              if (error) {
                toast.error("Error al iniciar con Google", {
                  description: error.message,
                })
              }
            }}
          >
            <svg
              className="mr-2 h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continuar con Google
          </Button>

          {/* Link de Registro */}
          <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border/50">
            ¿No tienes una cuenta?{" "}
            <Link
              href="/register"
              className="font-medium text-primary hover:underline transition-all duration-200 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1 rounded-sm px-1"
            >
              Regístrate aquí
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
