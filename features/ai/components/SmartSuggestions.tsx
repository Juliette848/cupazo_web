'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, ArrowRight, TrendingUp, Tag, DollarSign } from 'lucide-react'
import { sellerAiService, SmartSuggestion } from '../services/seller-ai.service'
import { Skeleton } from '@/components/ui/skeleton'
import { useRouter } from 'next/navigation'

export function SmartSuggestions() {
    const [suggestions, setSuggestions] = useState<SmartSuggestion[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const loadSuggestions = async () => {
            try {
                // We could pass the real user ID here
                const data = await sellerAiService.getSmartSuggestions('current-user-id')
                setSuggestions(data)
            } catch (error) {
                console.error('Failed to load AI suggestions', error)
            } finally {
                setLoading(false)
            }
        }

        loadSuggestions()
    }, [])

    const getIcon = (type: SmartSuggestion['type']) => {
        switch (type) {
            case 'promotion': return <Tag className="h-5 w-5 text-purple-500" />
            case 'trend': return <TrendingUp className="h-5 w-5 text-blue-500" />
            case 'pricing': return <DollarSign className="h-5 w-5 text-green-500" />
            default: return <Sparkles className="h-5 w-5 text-yellow-500" />
        }
    }

    if (loading) {
        return (
            <Card className="border-yellow-500/20 bg-yellow-500/5 mb-6">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-yellow-500" />
                        Cupazo AI Insights
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent mb-6">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-yellow-500 fill-yellow-500 animate-pulse" />
                    Sugerencias Inteligentes
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
                {suggestions.map((suggestion) => (
                    <div
                        key={suggestion.id}
                        className="flex flex-col justify-between rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-yellow-500/30"
                    >
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                {getIcon(suggestion.type)}
                                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                                    {Math.round(suggestion.confidence * 100)}% confianza
                                </span>
                            </div>
                            <h4 className="font-semibold leading-tight">{suggestion.title}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {suggestion.description}
                            </p>
                        </div>
                        {suggestion.actionLabel && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="mt-4 w-full justify-between hover:bg-yellow-500/10 hover:text-yellow-600 group"
                                onClick={() => suggestion.actionUrl && router.push(suggestion.actionUrl)}
                            >
                                {suggestion.actionLabel}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        )}
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
