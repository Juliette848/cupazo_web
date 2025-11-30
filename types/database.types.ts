export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string
                    name: string | null
                    email: string | null
                    address: string | null
                    address_lat: number | null
                    address_lng: number | null
                    reliability_score: number | null
                    role: 'buyer' | 'seller' | 'admin' | null
                    created_at: string
                    city: string | null
                }
                Insert: {
                    id: string
                    name?: string | null
                    email?: string | null
                    address?: string | null
                    address_lat?: number | null
                    address_lng?: number | null
                    reliability_score?: number | null
                    role?: 'buyer' | 'seller' | 'admin' | null
                    created_at?: string
                    city?: string | null
                }
                Update: {
                    id?: string
                    name?: string | null
                    email?: string | null
                    address?: string | null
                    address_lat?: number | null
                    address_lng?: number | null
                    reliability_score?: number | null
                    role?: 'buyer' | 'seller' | 'admin' | null
                    created_at?: string
                    city?: string | null
                }
            }
            deals: {
                Row: {
                    id: string
                    user_id: string
                    title: string
                    description: string | null
                    type: string | null
                    max_group_size: number | null
                    price: number
                    category: string | null
                    location_lat: number | null
                    location_lng: number | null
                    active: boolean
                    created_at: string
                    expires_at: string | null
                    image_url: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    title: string
                    description?: string | null
                    type?: string | null
                    max_group_size?: number | null
                    price: number
                    category?: string | null
                    location_lat?: number | null
                    location_lng?: number | null
                    active?: boolean
                    created_at?: string
                    expires_at?: string | null
                    image_url?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    title?: string
                    description?: string | null
                    type?: string | null
                    max_group_size?: number | null
                    price?: number
                    category?: string | null
                    location_lat?: number | null
                    location_lng?: number | null
                    active?: boolean
                    created_at?: string
                    expires_at?: string | null
                    image_url?: string | null
                }
            }
            match_groups: {
                Row: {
                    id: string
                    deal_id: string
                    max_group_size: number | null
                    status: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    deal_id: string
                    max_group_size?: number | null
                    status?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    deal_id?: string
                    max_group_size?: number | null
                    status?: string | null
                    created_at?: string
                }
            }
            match_group_members: {
                Row: {
                    id: string
                    group_id: string
                    user_id: string
                    role: string | null
                    joined_at: string
                    delivery_address: string | null
                    delivery_lat: number | null
                    delivery_lng: number | null
                    status: string | null
                }
                Insert: {
                    id?: string
                    group_id: string
                    user_id: string
                    role?: string | null
                    joined_at?: string
                    delivery_address?: string | null
                    delivery_lat?: number | null
                    delivery_lng?: number | null
                    status?: string | null
                }
                Update: {
                    id?: string
                    group_id?: string
                    user_id?: string
                    role?: string | null
                    joined_at?: string
                    delivery_address?: string | null
                    delivery_lat?: number | null
                    delivery_lng?: number | null
                    status?: string | null
                }
            }
            deal_interests: {
                Row: {
                    id: string
                    deal_id: string
                    user_id: string
                    status: string | null
                    preferred_time_window: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    deal_id: string
                    user_id: string
                    status?: string | null
                    preferred_time_window?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    deal_id?: string
                    user_id?: string
                    status?: string | null
                    preferred_time_window?: string | null
                    created_at?: string
                }
            }
            user_activity: {
                Row: {
                    id: string
                    user_id: string
                    deal_id: string | null
                    event_type: string | null
                    source: string | null
                    metadata: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    deal_id?: string | null
                    event_type?: string | null
                    source?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    deal_id?: string | null
                    event_type?: string | null
                    source?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
            }
            transactions: {
                Row: {
                    id: string
                    match_group_id: string
                    payer_user_id: string
                    amount_total: number
                    platform_fee: number
                    delivery_fee: number
                    payment_status: string | null
                    stripe_payment_id: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    match_group_id: string
                    payer_user_id: string
                    amount_total: number
                    platform_fee: number
                    delivery_fee: number
                    payment_status?: string | null
                    stripe_payment_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    match_group_id?: string
                    payer_user_id?: string
                    amount_total?: number
                    platform_fee?: number
                    delivery_fee?: number
                    payment_status?: string | null
                    stripe_payment_id?: string | null
                    created_at?: string
                }
            }
            match_recommendations: {
                Row: {
                    id: string
                    user_id: string
                    candidate_id: string
                    distance_km: number | null
                    similarity: number | null
                    reliability_score: number | null
                    role: string | null
                    rank: number | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    candidate_id: string
                    distance_km?: number | null
                    similarity?: number | null
                    reliability_score?: number | null
                    role?: string | null
                    rank?: number | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    candidate_id?: string
                    distance_km?: number | null
                    similarity?: number | null
                    reliability_score?: number | null
                    role?: string | null
                    rank?: number | null
                    created_at?: string
                }
            }
            group_messages: {
                Row: {
                    id: string
                    group_id: string
                    sender_id: string
                    content: string | null
                    is_system_message: boolean | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    group_id: string
                    sender_id: string
                    content?: string | null
                    is_system_message?: boolean | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    group_id?: string
                    sender_id?: string
                    content?: string | null
                    is_system_message?: boolean | null
                    created_at?: string
                }
            }
            feature_embeddings: {
                Row: {
                    id: string
                    entity_type: string | null
                    entity_id: string
                    embedding: string | null // vector type often handled as string in JS clients or specific vector type
                    source: string | null
                    updated_at: string
                }
                Insert: {
                    id?: string
                    entity_type?: string | null
                    entity_id: string
                    embedding?: string | null
                    source?: string | null
                    updated_at?: string
                }
                Update: {
                    id?: string
                    entity_type?: string | null
                    entity_id?: string
                    embedding?: string | null
                    source?: string | null
                    updated_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
