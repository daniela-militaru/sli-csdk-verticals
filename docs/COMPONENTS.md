# Components

React components in this clone, taken from each host’s `src/components/` folders. Shared layout and Pages components are listed once. Each vertical section lists only what that host adds.

Paths are `industry-verticals/{folder}/src/components/{name}/`.

## Hosts

| Folder | Site | Deploy key |
| ------ | ---- | ---------- |
| `healthcare` | Nova Medical | `healthcare` |
| `luxury-retail` | Essential Living | `luxury-retail` |
| `retail` | FormaLux | `nextjsstarter` |
| `starter` | starter | not deployed |
| `travel` | Skywings | `travel` |
| `energy` | Gridwell | `energy` |
| `ashurst` | Ashurst Perkins Coie | `ashurst` |
| `access-storage` | Access Self Storage | `access-storage` |
| `linklaters` | Linklaters | `linklaters` |

## Shared

These folders exist on every host except where noted. `starter` has the layout set only (no header, footer, or hero).

| Folder | Rendering | Role |
| ------ | --------- | ---- |
| `column-splitter` | ColumnSplitter | Multi-column layout |
| `container` | Container | Styled wrapper |
| `content-block` | ContentBlock | Rich content block |
| `content-sdk` | Content SDK helpers | SDK field components |
| `image` | Image | Media library image |
| `link-list` | LinkList | Title, link, and text list |
| `navigation` | Navigation | Site menu |
| `non-sitecore` | — | Local UI helpers, not renderings |
| `page-content` | PageContent | Fields from a datasource |
| `partial-design-dynamic-placeholder` | PartialDesignDynamicPlaceholder | Partial design placeholder |
| `promo` | Promo | Image, text, and link |
| `rich-text` | RichText | HTML rich text |
| `row-splitter` | RowSplitter | Multi-row layout |
| `search-experience` | Search | Search UI |
| `title` | Title | Page title or subtitle |

Also on the full verticals (not `starter`): `footer`, `header` (`header-extended` on healthcare), `hero-banner`, `section-wrapper`, `social-follow`, `theme-editor`.

## Pages toolbox

Sitecore AI Pages groups the shared renderings like this:

| Category | Components |
| -------- | ---------- |
| Media | Image |
| Navigation | LinkList, Navigation |
| Page content | PageContent, Promo, RichText, Title |
| Page structure | ColumnSplitter, Container, RowSplitter |

In Pages, open a placeholder (`headless-main`, `headless-header`, `headless-footer`), insert the component, assign a datasource when asked, then publish.

## Healthcare — Nova Medical

Doctors and reviews.

`doctor-details`, `doctors-listing`, `reviews`, `header-extended`, `theme-switcher`

## Luxury retail — Essential Living

Products, offers, and a page header.

`product-details`, `product-listing`, `selected-products`, `offers`, `page-header`, `navigation-icons`, `language-switcher`, `social-feed`

## Retail — FormaLux

The widest catalog: products, articles, offers, and forms. Deploy key is `nextjsstarter`.

`all-products-carousel`, `product-details`, `product-listing`, `selected-products`, `article-details`, `article-listing`, `selected-articles`, `offers`, `reviews`, `breadcrumb`, `contact-form`, `subscribe`, `navigation-icons`, `language-switcher`, `social-feed`

## Starter

Layout and Pages components only: the shared table above, without header, footer, hero, or search chrome beyond `search-experience`.

## Travel — Skywings

Articles, destinations, and deals.

`article-details`, `article-listing`, `selected-articles`, `destination-details`, `destination-listing`, `selected-destinations`, `deals`, `icon-link-list`, `item-finder`, `subscribe`

## Energy — Gridwell

Articles plus grid status.

`article-details`, `article-listing`, `selected-articles`, `grid-conditions`, `grid-demand`, `gridstatusgauge`

## Professional services — Ashurst Perkins Coie

Homepage, insights listing, three insight articles, and the Financial Services and Technology sector pages. Search filters the local insight catalog.

`header`, `header-search`, `footer`, `hero-video`, `feature-split`, `locations-band`, `insights-hero`, `featured-insights`, `insights-search`, `article-hero`, `article-body`, `key-contacts`, `sector-hero`, `sector-intro`, `sector-accordion`, `sector-highlights`, `sector-capabilities`, `sector-carousel`, `cdp-profile`

`cdp-profile` is mounted on every page from the layout. It keeps a browser-local customer profile. See [ASHURST.md](./ASHURST.md).

## Self storage — Access Self Storage

Home, self storage, and the store finder. Quote forms link to the stores page. Store names are content on the homepage and the stores page.

`header`, `footer`, `promo-bar`, `quote-hero`, `trust-bar`, `offer-band`, `how-it-works`, `content-split`, `use-case-grid`, `link-row`, `expandable-copy`, `faq-list`, `page-hero`, `rich-text`, `benefit-list`, `card-carousel`, `quote-cta`, `store-finder`, `store-hero`, `store-facts`, `unit-sizes`, `nearby-stores`, `cdp-profile`

`cdp-profile` is mounted on every page from the layout. It keeps a browser-local customer profile. See [ACCESS-STORAGE.md](./ACCESS-STORAGE.md).

## Professional services — Linklaters

Homepage, the Fintech service page, and the Private Capital sector page. Other navigation labels stay as labels.

`header`, `footer`, `hero-carousel`, `news-carousel`, `promo-band`, `team-intro`, `page-hero`, `content-columns`, `offering-accordion`, `link-cards`, `people-row`, `cta-band`, `cdp-profile`

`page-hero` has a `WithCta` variant. It adds the Cta link as a button. The Default variant stays title, intro, and image.

`cdp-profile` is mounted on every page from the layout. It keeps a browser-local customer profile. See [LINKLATERS.md](./LINKLATERS.md).

## Where to read next

- [Junior developer guide](./JUNIOR-DEVELOPER-GUIDE.md) — placeholders, datasources, variants
- [Project structure](./PROJECT-STRUCTURE.md) — where the hosts and YAML live
