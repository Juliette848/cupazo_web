import { createClient } from '@/lib/supabase/client'

export interface SmartSuggestion {
    id: string
    title: string
    description: string
    type: 'promotion' | 'pricing' | 'inventory' | 'trend'
    confidence: number
    actionLabel?: string
    actionUrl?: string
}

export const sellerAiService = {
    async getSmartSuggestions(sellerId: string): Promise<SmartSuggestion[]> {
        // In a real scenario, this would call an Edge Function connected to OpenAI
        // For now, we return mocked "intelligent" data

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        return [
            {
                id: '1',
                title: 'Lanza un 2x1 este fin de semana',
                description: 'Tus ventas de "Hamburguesas" suelen subir un 40% los sábados. Un 2x1 podría duplicar tu tráfico.',
                type: 'promotion',
                confidence: 0.95,
                actionLabel: 'Crear Oferta 2x1',
                actionUrl: '/seller/deals?action=new&type=2x1'
            },
            {
                id: '2',
                title: 'Oportunidad en "Almuerzos"',
                description: 'Hay una alta demanda de menús ejecutivos en tu zona entre 12pm y 2pm. Considera una oferta grupal.',
                type: 'trend',
                confidence: 0.85,
                actionLabel: 'Ver Tendencia',
                actionUrl: '/seller'
            },
            {
                id: '3',
                title: 'Optimiza tu precio',
                description: 'Ofertas similares en tu zona tienen un precio promedio de S/ 15.00. Tu oferta actual está en S/ 20.00.',
                type: 'pricing',
                confidence: 0.75,
                actionLabel: 'Ajustar Precios',
                actionUrl: '/seller/deals'
            }
        ]
    }
}
