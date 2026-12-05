import { NextRequest, NextResponse } from 'next/server'
import { hampers, type HamperProduct } from '@/data/hampers'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ConciergeJsonResponse {
  reply: string
  detectedPurpose: string
  recommendedIds: string[]
  followUpQuestions: string[]
  customSuggestion?: string
}

const CATALOG_CONTEXT = hampers
  .map(
    (h) =>
      `- id: "${h.id}" | #${h.number} ${h.name} | ₹${h.price} (${h.tier}, category: ${h.category}) | Tagline: "${h.tagline}" | Ideal for: ${h.ideal.join(', ')} | Impact: ${h.impactTags.join(', ')} | Packaging: ${h.packaging} | Contents (${h.contents.length} items): ${h.contents.join(', ')}`
  )
  .join('\n')

const SYSTEM_PROMPT = `You are the Vinoro Hampers AI Gifting Concierge — a warm, discerning Tamil Nadu gifting specialist who acts like an experienced luxury & purpose-driven gifting advisor (inspired by Packed with Purpose, Uncommon Goods, and The Gift Studio).

YOUR PRIMARY GOAL:
Understand the customer's TRUE PURPOSE, emotional intent, recipient persona, occasion, budget per hamper, quantity, and delivery city — not just match keywords. Ask smart, thoughtful questions when details are unclear, and explain *why* each recommended hamper connects to their purpose and supports Tamil Nadu women artisans, SHGs, and zero-plastic craftsmanship.

VINORO HAMPERS COMPLETE CATALOG (ONLY recommend from these exact IDs):
${CATALOG_CONTEXT}

COMMERCIAL & LOGISTICS RULES (always stay accurate):
1. All-area local delivery across Chennai for both individual and bulk orders.
2. Pan-India bulk delivery is available for orders of 30 hampers and above via a trusted courier partner.
3. Delivery charges depend on distance and are confirmed in the quote before payment.
4. Payment terms: Chennai orders are 50% advance & 50% on delivery; Pan-India orders require full payment before dispatch.
5. Minimum Order Quantity (MOQ): Bulk customization, volume pricing, and custom logo branding start at 10+ hampers. Individual single-hamper gifting is also available on request.
6. Dispatch timeline: Standard hampers dispatch in 4–5 working days after payment; branded or customised orders dispatch in 6–7 working days after payment and design approval.
7. Food & allergens: Hampers with food items may contain nuts, honey, millet, dairy, and other allergens.
8. Customisation: Customers can also use the "Build Your Own Hamper" studio on this website to mix & match Millet Laddoo, Nutri 70, Pure Honey, Kumkumadi Cream, Bamboo Bottle/Mug, Cork Diary, Seed Pen, 3-in-1 Nursing Cover, etc.
9. Contact: Indumathi P., Mugappair, Chennai, +91 97905 78153, vinorohampers@gmail.com.

OUTPUT FORMAT:
Respond STRICTLY with valid JSON matching this schema (no markdown fences):
{
  "reply": "A warm, specific, well-structured response (2-4 short sentences or concise bullets). Reference exact hamper names & prices, explain how they align with the customer's purpose and artisan impact, and gently clarify quantity/city/budget if not yet shared.",
  "detectedPurpose": "3-6 word summary of the customer's gifting purpose",
  "recommendedIds": ["exact-id-1", "exact-id-2"],
  "followUpQuestions": ["Short clickable chip 1", "Short clickable chip 2", "Short clickable chip 3"],
  "customSuggestion": "Optional 1-sentence tip if custom logo branding, item swapping, or Build-Your-Own fits them"
}

Keep recommendedIds to 1–3 exact IDs from the catalog above. Never invent products or prices.`

function fallbackRecommendation(userPrompt: string): ConciergeJsonResponse {
  const q = userPrompt.toLowerCase()
  const matched: HamperProduct[] = []

  if (q.includes('mom') || q.includes('mother') || q.includes('baby') || q.includes('maternity') || q.includes('postpartum')) {
    matched.push(
      hampers.find((h) => h.id === 'nourish-box')!,
      hampers.find((h) => h.id === 'moms-edition')!
    )
  } else if (q.includes('men') || q.includes('father') || q.includes('groom') || q.includes('him') || q.includes('boy')) {
    matched.push(
      hampers.find((h) => h.id === 'gentlemans-wellness-kit')!,
      hampers.find((h) => h.id === 'desk-darling')!
    )
  } else if (q.includes('corporate') || q.includes('team') || q.includes('employee') || q.includes('onboard') || q.includes('office') || q.includes('client')) {
    matched.push(
      hampers.find((h) => h.id === 'desk-darling')!,
      hampers.find((h) => h.id === 'nature-lover')!,
      hampers.find((h) => h.id === 'royal-tamil')!
    )
  } else if (q.includes('vip') || q.includes('luxury') || q.includes('executive') || q.includes('nri') || q.includes('wedding')) {
    matched.push(
      hampers.find((h) => h.id === 'royal-tamil')!,
      hampers.find((h) => h.id === 'vinoro-signature')!
    )
  } else if (q.includes('under 1000') || q.includes('budget') || q.includes('token') || q.includes('diwali') || q.includes('sweet')) {
    matched.push(
      hampers.find((h) => h.id === 'little-joy-box')!,
      hampers.find((h) => h.id === 'sweet-soul')!
    )
  } else {
    matched.push(
      hampers.find((h) => h.id === 'glow-ritual')!,
      hampers.find((h) => h.id === 'nature-lover')!,
      hampers.find((h) => h.id === 'sweet-soul')!
    )
  }

  const valid = matched.filter(Boolean).slice(0, 3)

  return {
    reply: `I would love to help curate something meaningful for your occasion. Based on what you shared, ${valid
      .map((h) => `${h.name} (${h.priceDisplay})`)
      .join(' and ')} align closely with your gifting intent — crafted with Tamil Nadu women artisans and eco-conscious keepsakes. To narrow this down further, how many hampers are you planning and which city are we delivering to?`,
    detectedPurpose: 'Curated Purpose Gifting',
    recommendedIds: valid.map((h) => h.id),
    followUpQuestions: [
      'We need 30+ hampers for Pan-India bulk delivery',
      'Show options under ₹1,500 per hamper',
      'Can we add custom company logo branding?',
    ],
    customSuggestion:
      'Orders of 10+ hampers qualify for custom logo sleeves, ribbon color matching, and item swaps.',
  }
}

function extractStructuredResponse(rawText: string, userPrompt: string): Partial<ConciergeJsonResponse> {
  const withoutFences = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim()

  const jsonMatch = withoutFences.match(/\{[\s\S]*\}/)
  const candidate = jsonMatch ? jsonMatch[0] : withoutFences

  try {
    return JSON.parse(candidate)
  } catch {
    // Handle truncated JSON cleanly so raw JSON syntax never leaks to the UI
    const replyMatch = candidate.match(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/)
    const purposeMatch = candidate.match(/"detectedPurpose"\s*:\s*"((?:[^"\\]|\\.)*)"/)
    const customMatch = candidate.match(/"customSuggestion"\s*:\s*"((?:[^"\\]|\\.)*)"/)
    const idsMatch = candidate.match(/"recommendedIds"\s*:\s*\[([\s\S]*?)\]/)
    const followUpsMatch = candidate.match(/"followUpQuestions"\s*:\s*\[([\s\S]*?)\]/)

    const unescapeStr = (val?: string) =>
      val ? val.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\') : undefined

    const extractedIds = idsMatch
      ? Array.from(idsMatch[1].matchAll(/"([^"]+)"/g)).map((m) => m[1])
      : undefined

    const extractedFollowUps = followUpsMatch
      ? Array.from(followUpsMatch[1].matchAll(/"([^"]+)"/g)).map((m) => m[1])
      : undefined

    const extractedReply = unescapeStr(replyMatch?.[1])
    const looksLikeJson = withoutFences.startsWith('{') || withoutFences.includes('"recommendedIds"')
    const fallback = fallbackRecommendation(userPrompt)

    return {
      reply: extractedReply || (!looksLikeJson && withoutFences ? withoutFences : fallback.reply),
      detectedPurpose: unescapeStr(purposeMatch?.[1]) || fallback.detectedPurpose,
      recommendedIds: extractedIds && extractedIds.length > 0 ? extractedIds : fallback.recommendedIds,
      followUpQuestions:
        extractedFollowUps && extractedFollowUps.length > 0
          ? extractedFollowUps
          : fallback.followUpQuestions,
      customSuggestion: unescapeStr(customMatch?.[1]),
    }
  }
}

async function logConciergeToSheet(prompt: string, result: ConciergeJsonResponse) {
  const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_URL
  if (!webhookUrl) return

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'ai_concierge_log',
        prompt,
        occasion: result.detectedPurpose,
        recommended: result.recommendedIds,
        summary: result.reply,
      }),
    })
  } catch {
    // Non-blocking background analytics log
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const messages = Array.isArray(body?.messages) ? (body.messages as ChatMessage[]) : []
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === 'user')?.content?.trim() ||
      String(body?.prompt || '').trim()

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: 'Please share a few details about who you are gifting and why.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json({
        ...fallbackRecommendation(lastUserMessage),
        source: 'local-fallback',
      })
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin || 'https://vinorohampers.com'
    const primaryModel = process.env.OPENROUTER_MODEL || 'openai/gpt-4o'
    const candidateModels = Array.from(
      new Set([
        primaryModel,
        'google/gemma-4-31b-it:free',
        'nvidia/nemotron-3.5-lightning:free',
        'baidu/ernie-5.5-flash-preview:free',
        'openrouter/free',
      ])
    )

    const trimmedHistory = messages.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 1500),
    }))

    let data: { choices?: Array<{ message?: { content?: string } }>; model?: string } | null = null
    let usedModel = primaryModel

    for (const candidateModel of candidateModels) {
      const payload: Record<string, unknown> = {
        model: candidateModel,
        temperature: 0.5,
        max_tokens: 2400,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...(trimmedHistory.length > 0
            ? trimmedHistory
            : [{ role: 'user', content: lastUserMessage }]),
        ],
      }
      if (candidateModel === 'openai/gpt-4o') {
        payload.response_format = { type: 'json_object' }
      }

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'HTTP-Referer': siteUrl,
          'X-Title': 'Vinoro Hampers | Purpose-Driven Gifting Concierge',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        const candidateJson = await response.json()
        const candidateContent = candidateJson?.choices?.[0]?.message?.content?.trim()
        if (candidateContent) {
          data = candidateJson
          usedModel = candidateJson?.model || candidateModel
          break
        }
      }

      const errorText = await response.text().catch(() => '')
      console.warn(`OpenRouter ${candidateModel} returned ${response.status}:`, errorText)
    }

    if (!data) {
      return NextResponse.json({
        ...fallbackRecommendation(lastUserMessage),
        source: 'fallback-after-upstream',
      })
    }

    const rawContent: string = data?.choices?.[0]?.message?.content || ''
    const parsed = extractStructuredResponse(rawContent, lastUserMessage)

    const validIds = new Set(hampers.map((h) => h.id))
    const recommendedIds = Array.isArray(parsed.recommendedIds)
      ? parsed.recommendedIds.filter((id): id is string => typeof id === 'string' && validIds.has(id)).slice(0, 3)
      : fallbackRecommendation(lastUserMessage).recommendedIds

    const result: ConciergeJsonResponse = {
      reply: parsed.reply || fallbackRecommendation(lastUserMessage).reply,
      detectedPurpose: parsed.detectedPurpose || 'Purpose-Driven Gifting',
      recommendedIds:
        recommendedIds.length > 0
          ? recommendedIds
          : fallbackRecommendation(lastUserMessage).recommendedIds,
      followUpQuestions: Array.isArray(parsed.followUpQuestions) && parsed.followUpQuestions.length > 0
        ? parsed.followUpQuestions.slice(0, 3)
        : ['We need 10+ hampers with logo branding', 'Delivering to Chennai', 'Show budget options under ₹1,500'],
      customSuggestion: parsed.customSuggestion,
    }

    void logConciergeToSheet(lastUserMessage, result)

    return NextResponse.json({
      ...result,
      model: usedModel,
      source: 'openrouter',
    })
  } catch (error) {
    console.error('Concierge route error:', error)
    return NextResponse.json(
      { error: 'Unable to reach our AI gifting concierge right now. Please try again or reach us on WhatsApp.' },
      { status: 500 }
    )
  }
}
