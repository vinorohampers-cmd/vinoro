import { NextRequest, NextResponse } from 'next/server'
import { buildWhatsAppUrl } from '@/data/hampers'

type InquiryType = 'order_inquiry' | 'corporate_quote' | 'custom_build' | 'subscriber'

function generateReferenceId(): string {
  const now = new Date()
  const yy = String(now.getFullYear()).slice(-2)
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `VIN-${yy}${mm}${dd}-${rand}`
}

function formatWhatsAppSummary(type: InquiryType, refId: string, body: Record<string, unknown>): string {
  const deliveryLocation = String(body.address || body.city || 'Chennai')

  if (type === 'corporate_quote') {
    return [
      `Hello Vinoro Hampers! Corporate Bulk Quote Request (${refId})`,
      body.company ? `Company: ${body.company}` : '',
      `Name: ${body.name || 'N/A'}`,
      `Mobile: ${body.phone || 'N/A'}`,
      `Email: ${body.email || 'N/A'}`,
      `Delivery Address: ${deliveryLocation}`,
      `Quantity: ${body.quantity || 10} hampers`,
      `Preferred Tier: ${body.tier || 'Custom Curation'}`,
      `Custom Branding: ${body.branding ? 'Yes' : 'No'}`,
      body.notes ? `Purpose/Notes: ${body.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  if (type === 'custom_build') {
    const items = Array.isArray(body.items) ? body.items.join(', ') : String(body.items || '')
    return [
      `Hello Vinoro Hampers! Custom Hamper Build (${refId})`,
      `Name: ${body.name || 'N/A'}`,
      `Mobile: ${body.phone || 'N/A'}`,
      `Email: ${body.email || 'N/A'}`,
      `Delivery Address: ${deliveryLocation}`,
      `Packaging: ${body.packaging || ''}`,
      `Selected Items: ${items}`,
      `Quantity: ${body.quantity || 1} | ${
        Number(body.estimatedTotal || 0) > 0
          ? `Est. Total: ₹${body.estimatedTotal}`
          : 'Price: Confirmed in Quote'
      }`,
      body.giftNote ? `Card/Ribbon Note: ${body.giftNote}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  const itemsList = Array.isArray(body.items)
    ? body.items
        .map((item: { name?: string; qty?: number; price?: number }) =>
          `${item.name || 'Hamper'} × ${item.qty || 1}`
        )
        .join(', ')
    : String(body.items || body.hamperName || '')

  return [
    `Hello Vinoro Hampers! New Order / Quote Inquiry (${refId})`,
    `Name: ${body.name || 'N/A'}`,
    `Mobile: ${body.phone || 'N/A'}`,
    `Email: ${body.email || 'N/A'}`,
    `Delivery Address: ${deliveryLocation}`,
    body.company ? `Organisation: ${body.company}` : '',
    `Total Hampers: ${body.totalQuantity || body.quantity || 1}`,
    `Selection: ${itemsList}`,
    `Estimated Subtotal: ${
      Number(body.estimatedTotal || 0) > 0 ? `₹${body.estimatedTotal}` : 'Confirmed in Quote'
    }`,
    body.giftNote ? `Gift / Customisation Note: ${body.giftNote}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>
    const type = (String(body.type || 'order_inquiry') as InquiryType)

    if (type === 'subscriber') {
      const contact = String(body.contact || body.email || body.phone || '').trim()
      if (!contact) {
        return NextResponse.json({ error: 'Please provide an email address or WhatsApp number.' }, { status: 400 })
      }
    } else {
      const name = String(body.name || '').trim()
      const phone = String(body.phone || '').trim()
      const email = String(body.email || '').trim()
      const address = String(body.address || body.city || '').trim()
      if (!name || !phone || !email || !address) {
        return NextResponse.json(
          { error: 'Please enter your Name, Mobile Number, Email Address, and Delivery Address.' },
          { status: 400 }
        )
      }
    }

    const referenceId = generateReferenceId()
    const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim()
    let sheetSynced = false

    if (webhookUrl) {
      try {
        const gsResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...body, referenceId }),
          redirect: 'follow',
        })
        sheetSynced = gsResponse.ok
      } catch (err) {
        console.error('Google Apps Script sync error:', err)
      }
    }

    const whatsappSummary = formatWhatsAppSummary(type, referenceId, body)
    const whatsappUrl = buildWhatsAppUrl(whatsappSummary)

    return NextResponse.json({
      ok: true,
      referenceId,
      sheetSynced,
      whatsappUrl,
      message:
        type === 'subscriber'
          ? 'Thank you. We have registered your contact for our seasonal hampers & corporate lookbook.'
          : `Request ${referenceId} received. Our Chennai curation desk will respond within 24 hours.`,
    })
  } catch (error) {
    console.error('Inquiry API error:', error)
    return NextResponse.json(
      { error: 'Could not submit your inquiry right now. Please connect with us on WhatsApp.' },
      { status: 500 }
    )
  }
}
