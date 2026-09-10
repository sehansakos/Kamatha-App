# Kamatha — starter codebase

Kamatha ("the threshing floor" in Sinhala) is a direct farmer-to-buyer marketplace concept for
Sri Lanka's smallholder vegetable and fruit growers. This repo is a working React + Vite starter
that reproduces the four core screens from the design prototype, wired to local mock data, so a
dev team has real code to extend rather than a static mockup to redo.

**See the visual reference / clickable design:** the companion prototype (same screens, same
design tokens) is published as a Claude Artifact — ask for the link if you don't have it, or
regenerate it from `kamatha-prototype.html` in the outputs folder next to this project.

## The gap this fills

Sri Lanka has ~40 agritech startups but no dominant player that lets a farmer sell directly to a
verified bulk buyer. The two existing large players are advisory-only (Govi Mithuru, one-way price
broadcast) or government data infrastructure (CROPIX, launched Jan 2026 — no consumer-facing app
layer yet). Kamatha is the commerce layer: reverse-auction bidding, cold-chain slot booking to cut
the 20–40% post-harvest loss rate, and a price-insights view built on the same open crop data
CROPIX now exposes.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production bundle in `dist/`.

Requires Node 18+.

## Project structure

```
index.html                      Vite entry point, Google Fonts links
src/
  main.jsx                      React root
  App.jsx                       Screen router + shared state (listings, active tab, toast)
  index.css                     Design tokens (light/dark) + all component styles
  data/
    mockData.js                 Crops, listings, cold-chain slots, insights, farmer profile
  components/
    NavBar.jsx                  Bottom tab bar (Market / My harvest / Cold chain / Insights)
    Sparkline.jsx                Reusable inline SVG price-trend chart
    screens/
      MarketScreen.jsx          Live auction feed
      BidDetailScreen.jsx       Single listing: bid history + place-a-bid form
      ColdChainScreen.jsx       Cold storage / transport slot booking
      InsightsScreen.jsx        30-day price movement across crops, "best to sell" pick
      MyHarvestScreen.jsx       Farmer's own listings, season earnings, cultivation calendar
```

State lives in `App.jsx` (React state, no external store) — `listings` is lifted there so a bid
placed in `BidDetailScreen` updates the card the buyer sees back in `MarketScreen` and
`MyHarvestScreen`. That's the one thing to preserve if you refactor: bids need a single source of
truth across screens.

## Wiring up real data

Everything currently reads from `src/data/mockData.js`. To connect a real backend:

1. **Listings & bids** — replace `initialListings` with a fetch to your marketplace API; replace
   the local `placeBid` reducer in `App.jsx` with a POST to your bidding endpoint, then re-fetch or
   optimistically update.
2. **CROPIX integration** — the app was designed assuming CROPIX's national crop registry and
   price APIs (opened Jan 2026) back the "CROPIX-verified plot" badge and the Insights screen's
   30-day trend data. Swap the static `trend` arrays for a call to CROPIX's public API once you
   have credentials.
3. **Cold chain** — `coldSlots` should come from whichever partner operators you integrate
   (booking confirmation is currently a client-side toast only; wire `onBook` in `App.jsx` to a
   real reservation call).
4. **Auth / farmer identity** — there's no login yet. `farmer` in `mockData.js` stands in for
   whatever your identity provider returns; NIC-based or mobile-OTP auth is the natural fit given
   Sri Lanka's rural connectivity patterns.

## Design notes

- Fonts: Fraunces (display), Work Sans (body), IBM Plex Mono (prices, timers, bid amounts) — all
  loaded from Google Fonts in `index.html`.
- Color tokens live at the top of `index.css` and are theme-aware (light/dark via
  `prefers-color-scheme`, with a `data-theme` override for an in-app toggle if you add one).
- The layout is mobile-first and intentionally lightweight — no component library, no router. Given
  Sri Lanka's rural internet penetration (~56%) and data-cost sensitivity, keep the dependency list
  small and consider a low-data/offline-first mode before adding heavier tooling.
- If you turn this into an installable PWA or React Native app, `src/data`, the screen components'
  props, and the design tokens in `index.css` are the pieces meant to survive that migration
  unchanged.
