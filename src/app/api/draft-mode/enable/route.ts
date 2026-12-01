import { redirect } from 'next/navigation'
import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { client } from '@/sanity/lib/client'

const token = process.env.SANITY_API_READ_TOKEN

export async function GET(request: Request) {
  if (!token) {
    // Graceful fallback if SANITY_API_READ_TOKEN isn't configured on the host yet:
    // keep published preview functional without breaking Presentation Tool iframe.
    const url = new URL(request.url)
    const target = url.searchParams.get('sanity-preview-pathname') || '/'
    const safeTarget = target.startsWith('/') && !target.startsWith('//') ? target : '/'
    return redirect(safeTarget)
  }

  const { GET: enableDraftMode } = defineEnableDraftMode({
    client: client.withConfig({ token }),
  })
  return enableDraftMode(request)
}
