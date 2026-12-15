/**
 * Store launch switch. Until STORE_ENABLED=true, the store is a read-only
 * "coming soon" catalogue: product pages render, but checkout, runs, licences
 * and artifacts are closed on the server, not just hidden in the UI.
 * Read at build time for static pages, so flipping it needs a redeploy.
 */
import { NextResponse } from 'next/server'

export function storeIsLive(): boolean {
  return process.env['STORE_ENABLED'] === 'true'
}

export function storeClosedResponse(): NextResponse {
  return NextResponse.json(
    { error: { code: 'store_closed', userMessage: 'The store is not open yet.' } },
    { status: 503 }
  )
}
