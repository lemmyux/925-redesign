# Navigation links (Framer, "2027 redesign")

Component "925 Navigation" (gX5cqjega) in layout template "925" (Y1BPuNdGJ).
Phone and tablet groups: "925 Menu group / Services" (kVejRi3la), "925 Menu group / Our work" (WEnbo5aGW), "925 Menu group / Industries" (QIwV205fM).

| Menu item | Goes to |
| --- | --- |
| Services label, All services, View all services | /services |
| Agentic Websites, MVP Design, AI UX/UI & Product Design, Founder Videos, Branding, Engineering | /services/<slug> |
| AI Product Strategy, AI Agent Development, Integration & Deployment | /services (no page of their own) |
| Our work label, All case studies, View all case studies | /case-study |
| Arentha, Scope, VitaShield, SOIN, Clona, MARA, Ayurveda Sofia, Offa, Tenset | /case-study/<slug> |
| Industries label (desktop) | /#industries, the industries section on Home (there is no industries main page) |
| Fintech, Web3, AI products, Real estate | /industries/fintech, web3, saas, real-estate |
| Outcomes, See outcomes | no link: /outcomes is missing from the branch (2026-12-28) |

CMS link form: `{ href: "/services/:O3uEWcakh", collectionItem: "<slug>" }` and `{ href: "/case-study/:B3xOiqtub", collectionItem: "<slug>" }`.
Industries use `{ href: "/industries/:JmOmQtbOW", collectionItem: "<slug>" }`.

In the desktop panels, item 01 is the main page: "All services" and "All case studies". The four Industries items have a fixed width of 292px, because fill width collapsed their text in the preview.
