# Design notes — personal portfolio, living edition (October 2026)

## Purpose

This is a personal space that expresses a creative and professional practice. It is not a résumé microsite, an official City of Portland page, or a corporate case-study catalog. The design should convey an experienced designer and product leader who is still curious, experimental, and willing to figure things out in public.

The process is intentionally iterative. A change is a hypothesis to test—not a permanent design mandate.

## Voice and professional work

- First person, conversational but specific. Personal rather than institutional.
- The formal role can appear alongside a broad design/leadership identity without dominating the site.
- Two decades of collaborative civic digital work are better presented as connected threads than as artificially isolated projects or invented outcome metrics. Collaboration is not a reason to erase specific contributions: say **I designed** where Julie did, and **we built** where it was collective. Never confuse humility with a lack of authorship.
- The first mobile-first PortlandMaps.com design was Julie’s contribution more than a decade ago. Its distinctive design decisions: moving beyond click-to-pan and zoom to continuous touch map navigation; using device location so people at a property, job site, or house viewing could find property records and permits; restructuring the information architecture; and making City-produced aerial imagery and professionally designed basemaps usable in that context. The GIS imagery, basemaps, and product were collaborative work, and the City’s later modernization in June 2026 was delivered by subsequent teams. Present her contribution as a distinct design lineage, using conceptual imagery clearly separated from screenshots.
- The original public-process platform story begins with discovery, user workshops, journey mapping, and conversion of paper processes for community members and City operations. It subsequently evolved through multiple generations including eCouncil. The original system name and precise chronology still need confirmation; avoid the false claim that Julie supervised eCouncil staff or personally designed every successor.
- Retain clear commitments to accessibility, digital equity, antiracism, Title II disability access, and distinct Title VI/language access obligations. These describe principles and areas of practice, not universal compliance outcomes.

## Art direction

Soft black, cool white, cool gray, strong contrast; an editorial foundation made more expressive through unusual typesetting, interrupted grid rhythms, intentional negative space, and conceptual diagrams. Avoid cosmetic novelty with no meaning. Differentiate experiments visually without turning the professional work into a corporate résumé.

The exploratory opening now reads **“I make things. Some are questionable.”** The home page has three entrances (practical tools, experimental questions, collaborative public digital work) rather than leading with professional categories. The graphic is a three-state interactive network: a conceptual toy, deliberately **not** a scientific simulation or accessibility-dependent navigation.

This art direction is an experiment, not a permanent personal brand. We are deliberately maintaining tension between credible professional experience and intellectual curiosity without requiring everything to justify itself as career collateral. Keep this playful and revisable.

## Project architecture

The project gallery now distinguishes useful tools (SHOWS, Color Lab, Tubes, SVG Hopper, DRAPER) from exploratory work (Possible Realities). Almost the Same, Only Between, and Without Coordinates remain individually launchable investigations within the laboratory. Do not break or silently redirect their routes.

SHOWS has a featured independent-product section on the homepage and a dedicated case study at `/projects/shows-case-study/`. Keep this route separate from the canonical calendar (`https://shows.city/`) and the retained legacy snapshot (`/projects/shows/`). The study describes the motivation, design decisions, operating model, and current beta limitations without inventing reach or impact. It complements rather than replaces the playful opening and collaborative civic practice.

## Design and accessibility guardrails

Preserve semantic headings, keyboard operability, readable text, sufficient contrast, focused dialogs, prefers-reduced-motion behavior, reflow/zoom support, and descriptive links. Automated axe checks are part of QA, not evidence of full accessibility conformance.

Avoid invented case-study metrics and literal visual reconstructions of City products without approved source material. Concept art should remain identifiable as concept art. Public professional work is collaborative, with changing roles and product generations.

## Proposed next investigations

1. Test the first expressive homepage and grouped gallery on mobile and desktop, including keyboard-only use.
2. Consider a visual system that unifies the personal site without flattening each prototype’s own personality.
3. Explore the public-process design lineage as an editorial story, only when personal details and chronology are confirmed.
4. Preserve active prototype routes while continuing to identify and remove genuinely unreferenced test pages; retain dated SHOWS research as historical documentation.
5. Move towards a maintainable system of shared tokens or components only when the benefit outweighs complexity for a small static site.

## Science editorial illustration (October 30, 2026)

Show early print editorial art as an authored visual practice, not merely a historical résumé credential. The three annual *Science* Cell Signaling covers (May 31, 2002; June 6, 2003; November 26, 2004) are the starting gallery. Publish all personal work under the single current portfolio identity, **Julie Owens**; do not add past surnames. This is an artist-led narrative drawn from Julie's firsthand account, not a claim of independent verification of every cover credit.

Retain the covers' original colors amid the mostly monochrome site. The initial cover thumbnails are low-resolution crops from Science's original issue pages captured and supplied for this portfolio; replace them with authorized higher-resolution files if/when available. Do not confuse these published covers with the site's conceptual illustrations. Link every cover to its issue and identify AAAS as rights holder.

## Prototype cleanup (October 30, 2026)

The A/B test for SHOWS was resolved in favor of the mixed, date-first calendar, now published at `/projects/shows/`. Remove its two obsolete public preview pages, their dedicated legacy renderer (`preview.js`), and their preview-specific browser test; the normal SHOWS browser and mobile-date tests remain. Keep `preview.css`: despite its legacy filename, the **production** SHOWS page loads it. The canonical `julegan/shows` source no longer ships the A/B pages. The three Possible Realities experiments remain active, independently linked projects, not old previews.
