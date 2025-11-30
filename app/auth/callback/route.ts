import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/admin/dashboard'
    const error = searchParams.get('error')
    const errorDescription = searchParams.get('error_description')

    if (error) {
        console.error('OAuth error:', error, errorDescription)
        return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(errorDescription || error)}`)
    }

    if (code) {
        const supabase = await createClient()
        const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

        if (!exchangeError && data.session) {
            // The session is already set in cookies by @supabase/ssr
            // But we also need to set user_id and user_email for the proxy/app compatibility
            const cookieStore = await cookies()

            cookieStore.set('user_id', data.user.id, {
                httpOnly: false,
                path: '/',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 7 days
            })

            if (data.user.email) {
                cookieStore.set('user_email', data.user.email, {
                    httpOnly: false,
                    path: '/',
                    sameSite: 'lax',
                    maxAge: 60 * 60 * 24 * 7, // 7 days
                })
            }

            // We also need to set the 'session' cookie because proxy.ts expects it.
            // @supabase/ssr sets 'sb-xxxx-auth-token', but our proxy looks for 'session'.
            cookieStore.set('session', data.session.access_token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 7 days
            })

            return NextResponse.redirect(`${origin}${next}`)
        } else {
            console.error('Exchange error:', exchangeError)
        }
    }

    // return the user to an error page with instructions
    return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
}
