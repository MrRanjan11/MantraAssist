import { draftMode } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  ;(await draftMode()).disable()
  const redirectUrl = request.nextUrl.searchParams.get('redirect') || '/'
  const safePath =
    redirectUrl.startsWith('/') && !redirectUrl.startsWith('//')
      ? redirectUrl
      : '/'
  return NextResponse.redirect(new URL(safePath, request.url))
}
