/**
 * DEV-ONLY payment bypass for QA. Mints a real access token (no Polar) and
 * redirects into the tool UI. Hard-gated: 404 unless NODE_ENV !== 'production'
 * AND STORE_DEV_TOKENS=1. Never enabled in production. See docs/store/qa/.
 */
import { getProduct } from '../../../../lib/store/products'
import { mintToken } from '../../../../lib/store/access'
import { storeClosedResponse, storeIsLive } from '../../../../lib/store/launch'

export async function GET(req: Request): Promise<Response> {
  if (!storeIsLive()) return storeClosedResponse()
  if (process.env.NODE_ENV === 'production' || process.env['STORE_DEV_TOKENS'] !== '1') {
    return new Response('Not found', { status: 404 })
  }
  const url = new URL(req.url)
  const slug = url.searchParams.get('slug') ?? ''
  const product = getProduct(slug)
  if (!product) return new Response(`Unknown product: ${slug}`, { status: 400 })

  const token = await mintToken(
    { purchaseId: `dev-${Date.now()}`, slug, email: 'qa@digitribe.local' },
    product.runsPerPurchase,
    Math.floor(Date.now() / 1000)
  )
  return Response.redirect(new URL(`/store/use/${token}`, url.origin), 302)
}
