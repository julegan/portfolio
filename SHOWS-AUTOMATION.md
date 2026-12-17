# SHOWS portfolio sync: retired legacy publication

## Standalone operating model

[julegan/shows](https://github.com/julegan/shows) is the canonical source for the current calendar, and [shows.city](https://shows.city/) is the independent product address. Canonical discovery, evidence, review, trusted-original publication, and standalone deployment are governed by that repository's policies. Portfolio is no longer a second publishing target.

The legacy Portfolio workflow `.github/workflows/sync-shows.yml` is retired. It formerly polled approved canonical main every two hours (and accepted manual dispatch), attempted a narrow trusted append-only push to Portfolio main, and otherwise created or refreshed one rolling event-data PR. None of these actions are needed after standalone cutover. Keep its history in Git rather than an active or manually runnable publishing workflow.

## Snapshot and recovery

- Keep the existing approved static snapshot under `dist/projects/shows/`, its receiver, route handling, and validation/recovery helpers. The snapshot is deliberately frozen, so its listings become stale; use shows.city for current events.
- Retain the existing Cloudflare Worker configuration: the owner controls `SHOWS_STANDALONE_REDIRECTS`. With the flag enabled, the Worker issues an uncached 307 for the old calendar paths and copies their entire query string. Browsers carry the existing fragment to the destination. Portfolio case-study and other project routes remain independent.
- Do not turn off the redirect as part of retirement. To roll back the standalone calendar after owner approval, first assess the retained snapshot and explicitly review any required refresh against canonical data, then the owner can remove or set `SHOWS_STANDALONE_REDIRECTS=0` and deploy the binding change. Do not silently serve stale listings as a current calendar.
- No new source configuration, account permissions, deployment changes or event data changes are authorized by this retirement. If a future recovery requires a fresh copy, submit a dedicated owner-reviewed PR; automatic polling and trusted direct pushes stay disabled unless explicitly reauthorized.

## Retirement checklist

1. If the old sync workflow is still active before this change is merged, the owner can disable it under Portfolio → Actions → Sync approved SHOWS calendar (trusted originals + review) → workflow options → Disable workflow. Cancel any existing queued or in-progress sync run separately.
2. Merge the reviewed retirement PR removing the workflow and its publication authority. Retain the static snapshot.
3. Close any remaining obsolete bot-created Portfolio event publication PR without merging it. Do not close canonical SHOWS review PRs or change canonical Actions.
4. Verify no new Portfolio sync runs or rolling publication PRs appear, and that normal Portfolio quality checks and standalone SHOWS publication continue separately. GitHub may retain historical run records.

Legacy source and editorial notes describe the retained snapshot's historical policy; current source eligibility, editorial decisions and publication are governed by [julegan/shows](https://github.com/julegan/shows).
