# DEDICATED — technical feasibility and first draft
Date: 2026-12-03

Vision: the fastest way to find celiac-safe food near you, right now. This is a goal, not a guarantee about individual kitchens.

## Decisions
- Static, mobile-first route in portfolio; no new service, account, review ingestion, recommendation model, API key or paid service activated. Route-scoped browser geolocation permission (existing global policy denies it).
- Automatically refresh if permission is already granted and when returning to the foreground. Initial explicit location action and manual city/name search. No location history, coordinates in URLs, or custom analytics events. Shared portfolio page analytics remains; audit enhanced measurement and privacy before public launch.
- Dedicated means explicit facility-level business evidence. Shared/unknown facility with explicitly labeled GF options is separate, not a safety endorsement. No menu-based inference of dedicated fryers or preparation. Dated source evidence. Closed or uncertain business records excluded. Regular hours are estimates, not live; expire after 30 days. No invented distance for missing coordinates. Initial near-me coverage capped at 25 miles, not a worldwide coverage claim.
- Starter records are independently sourced from the linked business pages. Coordinate sources separate; missing coordinates stay null. The initial four Portland records are a small test set, not an editorial geographic restriction. Anywhere search matches existing records and offers a clearly unverified Google Maps search if none found; no live worldwide search yet.
- Text food descriptions and direct menu/photo links instead of unlicensed image copying. Do not use stock food imagery as a business photo.

## Feasibility
| Capability | Assessment |
|---|---|
| Geolocation | HTTPS and explicit browser permission; see https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API |
| Google Maps links | No API key for universal search URLs; use place ID when independently matched. https://developers.google.com/maps/documentation/urls/get-started |
| Worldwide candidate search | Places Text Search is feasible with server-side restricted credentials, quotas and location bias. Search hits are candidates only: verify first-party kitchen policy/menu separately. https://developers.google.com/maps/documentation/places/web-service/text-search |
| Current hours, closure/move | Places businessStatus and currentOpeningHours; hours are Enterprise SKU, not a free generic metadata field. https://developers.google.com/maps/documentation/places/web-service/data-fields |
| Photos | Places Photos can be shown with Google Maps and author attribution and source links; do not store photo names/URIs or copy imagery. Request fresh media on demand; official photos only with appropriate permission. https://developers.google.com/maps/documentation/places/web-service/place-photos |
| Storage | Store independent source evidence and place IDs, not restricted Google content. https://developers.google.com/maps/documentation/places/web-service/policies |
| Billing | Usage-based; highest requested field SKU determines search/details charge. Measure search, details and photo requests separately; set quota caps and budget alerts before enabling. https://developers.google.com/maps/billing-and-pricing/pricing |
| Maps saved lists | Individual links work; documented shortlist URLs may be explored with valid place IDs. No verified API for editing personal saved lists automatically. |
| Native Food Radar | Later: platform geofences, permission, current hours and facility evidence, local known-kitchen IDs; never send repeated discovery alerts for acknowledged kitchens. Web draft does not monitor background location. |

## Next implementation gate
1. Independently geocode verified physical addresses and extend initial evidence set across cities/countries.
2. Decide paid-data budget before enabling a restricted server-side Places adapter, live hours and attributed photos. Use no-store and rate limits; do not expose keys. No reliance on reviews.
3. On-demand discovery with explicit candidate separation; evidence from original business pages, language-aware and conservative. Define review workflow for changes, closures, conflicting evidence and stale claims. A broken website is not a closure. Do not automatically overwrite classifications.
4. Real-device location, keyboard, VoiceOver, contrast, 320px reflow, slow network and no-results testing. Native apps and one-time pricing later, after recurring costs measured.

## Testing
Node unit tests cover local hours, stale/closed exclusion, ranking, distance absence, outside coverage and route-scoped permission. CI runs them plus existing security suite. No real device or live Places test in this draft. No merge or production deploy by the assistant.

## Iteration 2 — 2026-12-03
Ten independently source-linked records in five metro areas (Portland, Denver, Boise/Meridian, San Francisco/Oakland, Salt Lake City). City anchors are deliberately approximate navigation groupings, never venue coordinates or distances. Earlier coordinates with insufficient provenance were removed. Manual search recognizes metro aliases. Published holiday exceptions where available and closing-soon indication; no guarantee about exceptional hours for other venues. Entire gluten-free food menu is explicitly separate from dedicated kitchen status. Source review can be run weekly after merge; it reports reachable/missing/redirected pages and stale published hours, never interprets HTTP failure as closure or refreshes verification dates. The workflow is read-only.
A server-side Google Places Text Search adapter is included as a tested module, but intentionally not wired to a public endpoint or configured: no billing or secrets were authorized. Before exposure implement cost caps, rate limiting, explicit privacy disclosure/consent for coarse location, provider attribution, no-store responses and live UI integration; independently establish place-ID identity and kitchen evidence before qualifying results. The adapter returns only unverified candidates, never reviews/ratings, and excludes non-operational or (for open-only requests) unknown hours. No live hours, photos, automatic classification, or worldwide verified results yet. Official menus remain the photo links; image rights/attribution remain a prerequisite. No separate design system or new primary controls.

## Iteration 3 — zero-cost constraint
No billable Google API calls, billing setup, external runtime search, or new service subscriptions. The verified directory runs from static assets. Added 3 primary-source-linked locations (13 total), including split lunch/dinner service, a published last-seating caveat, and explicit unknown hours for Petunia's. Directions are free Google Maps URLs. Search accepts multiple words, punctuation and diacritics; show closed/unknown options on demand even when some venues are open. Kitchen evidence expires after 90 days independently of the 30-day hours threshold; these conservative defaults require review and refresh. 
OpenStreetMap has diet:gluten_free=yes/only tags (https://wiki.openstreetmap.org/wiki/Key:diet:gluten_free). They are not proof of a dedicated kitchen. Public Nominatim and Overpass services have usage policies (https://operations.osmfoundation.org/policies/nominatim/ and https://wiki.openstreetmap.org/wiki/Overpass_API); do not make them an unlimited production dependency. The offline helper scripts/dedicated-osm-candidates.mjs accepts a manually obtained Overpass JSON export and produces attributed, explicitly unverified leads. No automatic import, network traffic, or user location sharing. OSM-derived data is subject to ODbL (https://www.openstreetmap.org/copyright); keep it separate and assess redistribution obligations before incorporation. No verified venue-level coordinates or licensed inline photos added in this iteration. Zero cost within existing hosting limits does not imply worldwide coverage. 
