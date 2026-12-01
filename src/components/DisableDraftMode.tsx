'use client'

import { useDraftModeEnvironment } from 'next-sanity/hooks'

export function DisableDraftMode() {
  const environment = useDraftModeEnvironment()

  // Only show outside of Presentation Tool iframe
  if (environment !== 'live' && environment !== 'unknown') return null

  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/api/draft-mode/disable"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        zIndex: 999999,
        padding: '10px 16px',
        borderRadius: '999px',
        background: '#0b1f3a',
        color: '#ffffff',
        fontSize: '13px',
        fontWeight: 600,
        textDecoration: 'none',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      Exit Preview Mode
    </a>
  )
}
