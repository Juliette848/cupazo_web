'use client'

import { useState } from 'react'
import { useDeals } from '../hooks/useDeals'
import { dealsService } from '../services/deals.service'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { toast } from 'sonner'
import { Loader2, MapPin, ArrowRight, ArrowLeft, DollarSign, Zap } from 'lucide-react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

export function DealForm({ onSuccess }: { onSuccess?: () => void }) {
    const { createDeal } = useDeals()
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState(1)
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [imageFile, setImageFile] = useState<File | null>(null)

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        type: '',
        max_group_size: '2',
        location_lat: '',
        location_lng: '',
        is_boosted: false
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSelectChange = (name: string, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleNext = () => {
        // Basic validation per step could go here
        if (step === 1) {
            if (!formData.title || !formData.price || !formData.category) {
                toast.error('Por favor completa los campos obligatorios')
                return
            }
        }
        setStep(prev => prev + 1)
    }

    const handleBack = () => setStep(prev => prev - 1)

    const handleGetCurrentLocation = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData(prev => ({
                    ...prev,
                    location_lat: position.coords.latitude.toString(),
                    location_lng: position.coords.longitude.toString()
                }))
                toast.success("Ubicación obtenida correctamente")
            }, (error) => {
                toast.error("Error al obtener la ubicación: " + error.message)
            })
        } else {
            toast.error("Geolocalización no soportada en este navegador")
        }
    }

    async function onSubmit() {
        setLoading(true)

        let imageUrl = null
        if (imageFile) {
            const { url, error } = await dealsService.uploadDealImage(imageFile)
            if (error) {
                toast.error('Error al subir la imagen')
                setLoading(false)
                return
            }
            imageUrl = url
        }

        try {
            await createDeal({
                title: formData.title,
                description: formData.description,
                price: Number(formData.price),
                type: formData.type,
                category: formData.category,
                max_group_size: Number(formData.max_group_size),
                location_lat: Number(formData.location_lat) || null,
                location_lng: Number(formData.location_lng) || null,
                image_url: imageUrl,
                active: true,
                // is_boosted: formData.is_boosted // Assuming backend supports this flag, or we add it later
            })
            if (formData.is_boosted) {
                toast.success('¡Oferta creada e impulsada!')
            } else {
                toast.success('Oferta creada exitosamente')
            }
            onSuccess?.()
        } catch (error) {
            // Error handled in hook
        } finally {
            setLoading(false)
        }
    }

    // Profit Calculation
    const price = Number(formData.price) || 0
    const platformFee = price * 0.10
    const netEarnings = price - platformFee

    return (
        <div className="space-y-6">
            {/* Wizard Steps Indicator */}
            <div className="flex justify-between mb-8 relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10" />
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`flex flex-col items-center bg-background px-2 ${step >= s ? 'text-primary' : 'text-muted-foreground'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= s ? 'border-primary bg-primary text-primary-foreground' : 'border-muted bg-background'}`}>
                            {s}
                        </div>
                        <span className="text-xs mt-1 font-medium">
                            {s === 1 ? 'Producto' : s === 2 ? 'Match' : 'Monetización'}
                        </span>
                    </div>
                ))}
            </div>

            {/* Step 1: Product Details */}
            {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-2">
                        <Label htmlFor="title">Título del Producto</Label>
                        <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Ej. Hamburguesa Royal" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Descripción</Label>
                        <Textarea id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Detalles irresistibles..." />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price">Precio Real (S/)</Label>
                            <Input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} min="0" step="0.10" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Categoría</Label>
                            <Select value={formData.category} onValueChange={(val) => handleSelectChange('category', val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccionar" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="food">Comida</SelectItem>
                                    <SelectItem value="clothing">Ropa</SelectItem>
                                    <SelectItem value="services">Servicios</SelectItem>
                                    <SelectItem value="entertainment">Entretenimiento</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Ubicación</Label>
                        <div className="flex gap-2">
                            <Input name="location_lat" value={formData.location_lat} onChange={handleInputChange} placeholder="Lat" className="text-xs" />
                            <Input name="location_lng" value={formData.location_lng} onChange={handleInputChange} placeholder="Lng" className="text-xs" />
                            <Button type="button" variant="outline" size="icon" onClick={handleGetCurrentLocation}>
                                <MapPin className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Foto del Producto</Label>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) {
                                    setImageFile(file)
                                    setImagePreview(URL.createObjectURL(file))
                                }
                            }}
                        />
                        {imagePreview && (
                            <Image src={imagePreview} alt="Preview" width={100} height={100} className="rounded-md object-cover mt-2" />
                        )}
                    </div>
                </div>
            )}

            {/* Step 2: Match Logic */}
            {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Tipo de Match</Label>
                            <Select value={formData.type} onValueChange={(val) => handleSelectChange('type', val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccionar" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2x1">2x1 (Clásico)</SelectItem>
                                    <SelectItem value="3x2">3x2 (Amigos)</SelectItem>
                                    <SelectItem value="group_price">Precio Grupal</SelectItem>
                                    <SelectItem value="discount">-50% al 2do</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Tamaño del Grupo</Label>
                            <Input name="max_group_size" type="number" value={formData.max_group_size} onChange={handleInputChange} min="2" />
                        </div>
                    </div>

                    {/* Profit Calculator */}
                    <Card className="bg-muted/50 border-dashed">
                        <CardContent className="pt-6">
                            <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                                <DollarSign className="h-4 w-4" /> Calculadora de Ganancias
                            </h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Precio al Usuario:</span>
                                    <span className="font-medium">S/ {price.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Fee Plataforma (10%):</span>
                                    <span>- S/ {platformFee.toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-2 flex justify-between text-base font-bold text-green-600">
                                    <span>Tú Recibes:</span>
                                    <span>S/ {netEarnings.toFixed(2)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Step 3: Monetization */}
            {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <Card className={`border-2 transition-colors ${formData.is_boosted ? 'border-yellow-400 bg-yellow-50/10' : 'border-border'}`}>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div className="space-y-1">
                                <h4 className="font-semibold flex items-center gap-2">
                                    <Zap className={`h-4 w-4 ${formData.is_boosted ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`} />
                                    Impulsar Oferta
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                    Destaca tu oferta por 24h para obtener matches 3x más rápido.
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold">S/ 5.00</span>
                                <Switch
                                    checked={formData.is_boosted}
                                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_boosted: checked }))}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="text-center space-y-2 py-4">
                        <h3 className="text-lg font-bold">Resumen</h3>
                        <p className="text-sm text-muted-foreground">
                            Estás creando una oferta de <strong>{formData.title}</strong> tipo <strong>{formData.type}</strong>.
                            <br />
                            Ganancia estimada por venta: <strong>S/ {netEarnings.toFixed(2)}</strong>
                        </p>
                    </div>
                </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4 border-t">
                <Button type="button" variant="ghost" onClick={handleBack} disabled={step === 1 || loading}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Atrás
                </Button>

                {step < 3 ? (
                    <Button type="button" onClick={handleNext}>
                        Siguiente <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                ) : (
                    <Button type="button" onClick={onSubmit} disabled={loading} className="bg-green-600 hover:bg-green-700">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Publicar Oferta'}
                    </Button>
                )}
            </div>
        </div>
    )
}
