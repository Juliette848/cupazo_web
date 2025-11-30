"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import * as z from "zod";

import { signup } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logoApp from "@/assets/logo_app.png";

// Schema de validación
const registerSchema = z.object({
  email: z
    .string()
    .min(1, "El email es requerido")
    .email("Por favor ingresa un email válido"),
  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "La contraseña debe contener al menos una mayúscula, una minúscula y un número",
    ),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (data: RegisterFormValues) => {
    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("password", data.password);

      const result = await signup(formData);

      if (result?.success) {
        toast.success("¡Cuenta creada exitosamente!", {
          description: "Por favor inicia sesión con tus credenciales",
        });
        setTimeout(() => router.push("/login"), 1500);
      } else if (result?.error) {
        toast.error("Error en el registro", {
          description: result.error,
        });
        form.setError("root", {
          message: result.error,
        });
      }
    } catch (error) {
      console.error("Error durante el registro:", error);
      toast.error("Ocurrió un error", {
        description: "Por favor intenta nuevamente más tarde",
      });
    }
  };

  return (
    <main className="flex min-h-screen">
      {/* Sección Izquierda - Promocional */}
      <div
        className="hidden lg:flex lg:w-2/3 relative overflow-hidden"
        style={{
          backgroundImage: "url('/login_img.webp')",
          backgroundColor: "rgba(255, 200, 0, 0.9)",
          backgroundBlendMode: "luminosity",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <div className="relative z-10 flex flex-col justify-center px-16 py-20 text-black w-full">
          <div className="space-y-10 max-w-2xl">
            <div className="space-y-4">
              <h1 className="text-6xl font-bold leading-[1.1] text-black tracking-tight">
                Conectamos tus ofertas al futuro
              </h1>
              <div className="w-20 h-1 bg-black/30 rounded-full" />
            </div>
            <p className="text-2xl font-semibold text-black/95 leading-snug">
              Acceso exclusivo para tu equipo
            </p>
            <p className="text-lg text-black/85 leading-relaxed max-w-lg">
              Optimiza tus ventas, gestiona grupos de compra y mantén el control de tu
              operación desde un solo lugar. Tecnología y eficiencia para potenciar tu
              negocio.
            </p>
          </div>
        </div>
      </div>

      {/* Sección Derecha - Formulario de Registro */}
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
                Crear cuenta
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                Ingresa tu información para crear tu cuenta y comenzar a gestionar tus ofertas.
              </p>
            </div>
          </div>

          {/* Formulario de Registro */}
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Campo Email */}
            <div className="space-y-2.5">
              <Label
                htmlFor="register-email"
                className="text-sm font-semibold text-foreground block mb-1.5"
              >
                Correo electrónico{" "}
                <span className="text-destructive font-bold">*</span>
              </Label>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="space-y-1.5">
                    <Input
                      {...field}
                      id="register-email"
                      type="email"
                      placeholder="Correo electrónico"
                      autoComplete="email"
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.error ? "register-email-error" : undefined
                      }
                      className="h-11 text-sm border-2 focus:border-primary transition-colors"
                    />
                    {fieldState.error && (
                      <p
                        id="register-email-error"
                        className="text-xs text-destructive mt-1.5 animate-in fade-in duration-200 font-medium"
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
            <div className="space-y-2.5">
              <Label
                htmlFor="register-password"
                className="text-sm font-semibold text-foreground block mb-1.5"
              >
                Contraseña{" "}
                <span className="text-destructive font-bold">*</span>
              </Label>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="space-y-1.5">
                    <div className="relative">
                      <Input
                        {...field}
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Contraseña"
                        autoComplete="new-password"
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.error
                            ? "register-password-error"
                            : "register-password-hint"
                        }
                        className="h-11 text-sm border-2 focus:border-primary transition-colors pr-10"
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
                        id="register-password-error"
                        className="text-xs text-destructive mt-1.5 animate-in fade-in duration-200 font-medium"
                        role="alert"
                      >
                        {fieldState.error.message}
                      </p>
                    )}
                    <p
                      id="register-password-hint"
                      className="text-xs text-muted-foreground mt-1.5 leading-relaxed"
                    >
                      Mínimo 8 caracteres con mayúsculas, minúsculas y números
                    </p>
                  </div>
                )}
              />
            </div>

            {/* Mensaje de Error */}
            {form.formState.errors.root && (
              <div
                className="p-3 rounded-sm bg-destructive/10 border border-destructive/20 animate-in fade-in slide-in-from-top-2 duration-200"
                role="alert"
              >
                <p className="text-xs text-destructive font-medium">
                  {form.formState.errors.root.message}
                </p>
              </div>
            )}

            {/* Botón de Envío */}
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full h-11 text-sm font-semibold tracking-wide mt-8 rounded-sm transition-all duration-200"
            >
              {form.formState.isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creando cuenta...
                </span>
              ) : (
                "CREAR CUENTA"
              )}
            </Button>
          </form>

          {/* Link de Login */}
          <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border/50">
            ¿Ya tienes una cuenta?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline transition-all duration-200 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1 rounded-sm px-1"
            >
              Inicia sesión aquí
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
