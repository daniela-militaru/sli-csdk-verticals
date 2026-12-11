# Linklaters

Professional services site modeled on [linklaters.com](https://www.linklaters.com/). Isolated collection. Images belong in this site’s Media Library.

| | |
| --- | --- |
| App | `industry-verticals/linklaters` |
| Rendering host | `linklaters` |
| Site path | `/sitecore/content/linklaters/linklaters` |
| Module | `linklaters-scs` |
| Skill | [industry-verticals](../.cursor/skills/industry-verticals/SKILL.md) |

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services/fintech` | Fintech |
| `/sectors/private-capital` | Private Capital |

Other navigation labels stay as labels until a page is requested. Quote and contact actions are visual. Do not create a page for every sector, service, lawyer, or insight.

## CDP profile

A floating customer profile is mounted from `src/Layout.tsx`. It follows the Ashurst and Access Storage profile and does not call a CDP tenant. The browser stores the guest, visits, page views, and referral in `localStorage` under `linklaters-cdp-*`. Fintech and Private Capital page views add topic and industry affinities. Open it with the button at the bottom right, or add `?cdp=1` to the URL.
