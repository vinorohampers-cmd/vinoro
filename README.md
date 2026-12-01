# Vinoro Hampers — Purpose-Driven Commercial Gifting Platform

Curated artisanal, corporate, and new-mother gift hampers rooted in Tamil Nadu craftsmanship.

## Key Capabilities

- **12-Hamper Commercial Catalog** (`data/hampers.ts`): Curated Gifting Collection, Mama Collection, and Zero-Plastic Wellness Kits with smart filtering by occasion, budget, search, and wishlist.
- **AI Purpose Concierge** (`app/api/concierge/route.ts`): OpenRouter (`openai/gpt-4o`) conversational advisor that understands customer gifting purpose, recipient profile, budget, and quantity, recommending matching hampers with 1-click Quick View and Add to Bag.
- **Interactive Build-Your-Own Hamper Studio** (`components/vinoro/CustomHamperBuilder.tsx`): 4-step configurator for packaging bases, gourmet/skincare/bamboo items, card personalization, and bulk pricing.
- **Quote & Order Bag Drawer** (`components/vinoro/QuoteBagDrawer.tsx`): Persistent cart with live Chennai vs. 30+ Pan-India shipping progress and Google Sheets + WhatsApp checkout.
- **Corporate & Bulk Gifting Studio** (`components/vinoro/CorporateStudio.tsx`): Live quantity estimator (10+ logo branding, 30+ Pan-India logistics) and commercial proposal form.
- **Google Sheets Commercial Webhook** (`apps-script/Code.gs`): Ready-to-deploy Google Apps Script logging orders, corporate quotes, custom builds, AI leads, and subscribers directly into Google Sheets.

## Environment Setup

Copy `.env.example` to `.env.local` and configure:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openai/gpt-4o
NEXT_PUBLIC_SITE_URL=http://localhost:3000
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

## Development

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000).
