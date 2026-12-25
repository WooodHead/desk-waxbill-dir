export interface ComparePair { slug: string; a: string; b: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; members: number; locations: number; cycle: "annual" | "monthly"; }
export interface GuideMeta { slug: string; title: string; summary: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  {
    "slug": "skedda-vs-optix",
    "a": "skedda",
    "b": "optix",
    "title": "Skedda vs Optix (2026 Pricing)",
    "focus": "Per-space tiers vs base + active users"
  },
  {
    "slug": "proximity-vs-optix",
    "a": "proximity",
    "b": "optix",
    "title": "Proximity vs Optix (2026 Pricing)",
    "focus": "Member bands vs 50-included + overage"
  },
  {
    "slug": "proximity-vs-coworks",
    "a": "proximity",
    "b": "coworks",
    "title": "Proximity vs Coworks (2026 Pricing)",
    "focus": "Per-location bands vs Hybrid/Premium"
  },
  {
    "slug": "proximity-vs-sat-deskworks",
    "a": "proximity",
    "b": "sat-deskworks",
    "title": "Proximity vs Satellite Deskworks (2026 Pricing)",
    "focus": "Band jumps vs 40-included + $1.60"
  },
  {
    "slug": "optix-vs-spacebring",
    "a": "optix",
    "b": "spacebring",
    "title": "Optix vs Spacebring (2026 Pricing)",
    "focus": "Active-user scaling vs 50-user packs"
  },
  {
    "slug": "optix-vs-nexudus",
    "a": "optix",
    "b": "nexudus",
    "title": "Optix vs Nexudus (2026 Pricing)",
    "focus": "50-user base vs 75-user $239/loc"
  },
  {
    "slug": "optix-vs-sat-deskworks",
    "a": "optix",
    "b": "sat-deskworks",
    "title": "Optix vs Satellite Deskworks (2026 Pricing)",
    "focus": "$197+50 users vs $155+40 users"
  },
  {
    "slug": "spacebring-vs-nexudus",
    "a": "spacebring",
    "b": "nexudus",
    "title": "Spacebring vs Nexudus (2026 Pricing)",
    "focus": "$169 Business vs $239 Base/loc"
  },
  {
    "slug": "spacebring-vs-cobot",
    "a": "spacebring",
    "b": "cobot",
    "title": "Spacebring vs Cobot (2026 Pricing)",
    "focus": "Add-on model vs $81 entry slider"
  },
  {
    "slug": "coworks-vs-cobot",
    "a": "coworks",
    "b": "cobot",
    "title": "Coworks vs Cobot (2026 Pricing)",
    "focus": "Up to 150 members vs 10-member entry"
  },
  {
    "slug": "skedda-vs-deskbird",
    "a": "skedda",
    "b": "deskbird",
    "title": "Skedda vs deskbird (2026 Pricing)",
    "focus": "Per-space flat vs $3.75/active user"
  },
  {
    "slug": "skedda-vs-envoy",
    "a": "skedda",
    "b": "envoy",
    "title": "Skedda vs Envoy (2026 Pricing)",
    "focus": "$99/loc spaces vs $362/loc visitors"
  },
  {
    "slug": "skedda-vs-joan",
    "a": "skedda",
    "b": "joan",
    "title": "Skedda vs Joan (2026 Pricing)",
    "focus": "Space booking vs $51+display licenses"
  },
  {
    "slug": "skedda-vs-deskflex",
    "a": "skedda",
    "b": "deskflex",
    "title": "Skedda vs DeskFlex (2026 Pricing)",
    "focus": "$99 starter vs $50 Growth tier"
  },
  {
    "slug": "deskbird-vs-officely",
    "a": "deskbird",
    "b": "officely",
    "title": "deskbird vs Officely (2026 Pricing)",
    "focus": "$3.75/user vs $500/mo minimum"
  },
  {
    "slug": "envoy-vs-joan",
    "a": "envoy",
    "b": "joan",
    "title": "Envoy vs Joan (2026 Pricing)",
    "focus": "Workplace suite vs ePaper room screens"
  },
  {
    "slug": "joan-vs-meeting-room-365",
    "a": "joan",
    "b": "meeting-room-365",
    "title": "Joan vs Meeting Room 365 (2026 Pricing)",
    "focus": "$51 base+$10.99 vs $9/mo display"
  },
  {
    "slug": "ironwifi-vs-spotipo",
    "a": "ironwifi",
    "b": "spotipo",
    "title": "IronWifi vs Spotipo (2026 Pricing)",
    "focus": "$13/AP ($65 min) vs $59/loc portal"
  },
  {
    "slug": "cal-com-host-vs-calendly-cw",
    "a": "cal-com-host",
    "b": "calendly-cw",
    "title": "Cal.com vs Calendly (2026 Pricing)",
    "focus": "$12/user Teams vs $10/seat Standard"
  },
  {
    "slug": "cal-com-host-vs-cal-com-oss",
    "a": "cal-com-host",
    "b": "cal-com-oss",
    "title": "Cal.com vs Cal.com (2026 Pricing)",
    "focus": "Hosted Teams vs self-hosted MIT"
  },
  {
    "slug": "acuity-cw-vs-setmore-cw",
    "a": "acuity-cw",
    "b": "setmore-cw",
    "title": "Acuity Scheduling vs Setmore (2026 Pricing)",
    "focus": "Flat calendars vs $5/user Pro"
  },
  {
    "slug": "calendly-cw-vs-savvycal-cw",
    "a": "calendly-cw",
    "b": "savvycal-cw",
    "title": "Calendly vs SavvyCal (2026 Pricing)",
    "focus": "$10 Standard vs $10/$12 Basic"
  },
  {
    "slug": "docusign-cw-vs-pandadoc-cw",
    "a": "docusign-cw",
    "b": "pandadoc-cw",
    "title": "Docusign vs PandaDoc (2026 Pricing)",
    "focus": "$11 Personal vs $19 Starter/seat"
  },
  {
    "slug": "zendesk-cw-vs-helpscout-cw",
    "a": "zendesk-cw",
    "b": "helpscout-cw",
    "title": "Zendesk vs Help Scout (2026 Pricing)",
    "focus": "$19 Support vs $25 Standard agent"
  },
  {
    "slug": "crisp-cw-vs-helpscout-cw",
    "a": "crisp-cw",
    "b": "helpscout-cw",
    "title": "Crisp vs Help Scout (2026 Pricing)",
    "focus": "$45 workspace flat vs $25/user"
  },
  {
    "slug": "brevo-cw-vs-mailchimp-cw",
    "a": "brevo-cw",
    "b": "mailchimp-cw",
    "title": "Brevo vs Mailchimp (2026 Pricing)",
    "focus": "$9/mo Starter vs $13 Essentials"
  },
  {
    "slug": "slack-cw-vs-notion-cw",
    "a": "slack-cw",
    "b": "notion-cw",
    "title": "Slack vs Notion (2026 Pricing)",
    "focus": "$7.25 Pro chat vs $10 Plus wiki"
  },
  {
    "slug": "circle-cw-vs-mighty-cw",
    "a": "circle-cw",
    "b": "mighty-cw",
    "title": "Circle vs Mighty Networks (2026 Pricing)",
    "focus": "$89 Pro hub vs $79 Starter community"
  },
  {
    "slug": "webflow-cw-vs-framer-cw",
    "a": "webflow-cw",
    "b": "framer-cw",
    "title": "Webflow vs Framer (2026 Pricing)",
    "focus": "$15 Basic site vs $10 Basic site"
  },
  {
    "slug": "ghost-cw-vs-memberstack",
    "a": "ghost-cw",
    "b": "memberstack",
    "title": "Ghost vs Memberstack (2026 Pricing)",
    "focus": "$18 newsletter vs $25+4% gated site"
  }
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    "slug": "solo-25m-annual",
    "title": "25-Member Boutique Studio (Annual)",
    "persona": "Single-room creative loft with 25 active members",
    "members": 25,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "solo-25m-monthly",
    "title": "25-Member Boutique Studio (Monthly)",
    "persona": "Flexible month-to-month launch budget",
    "members": 25,
    "locations": 1,
    "cycle": "monthly"
  },
  {
    "slug": "club-40m-annual",
    "title": "40-Member Neighborhood Hub (Annual)",
    "persona": "Hits Proximity 40-member and Deskworks caps",
    "members": 40,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "club-40m-monthly",
    "title": "40-Member Neighborhood Hub (Monthly)",
    "persona": "Short-term lease testing 40 members",
    "members": 40,
    "locations": 1,
    "cycle": "monthly"
  },
  {
    "slug": "seed-50m-annual",
    "title": "50-Member Community Space (Annual)",
    "persona": "Exactly at Optix 50 included active users",
    "members": 50,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "seed-50m-monthly",
    "title": "50-Member Community Space (Monthly)",
    "persona": "No annual commitment at 50 members",
    "members": 50,
    "locations": 1,
    "cycle": "monthly"
  },
  {
    "slug": "mid-75m-annual",
    "title": "75-Member Shared Office (Annual)",
    "persona": "Matches Nexudus 75-user location ceiling",
    "members": 75,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "mid-85m-annual",
    "title": "85-Member Shared Office (Annual)",
    "persona": "Upper edge of Proximity 41\u201385 band",
    "members": 85,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "hub-100m-annual",
    "title": "100-Member Single Hub (Annual)",
    "persona": "Core benchmark for independent operators",
    "members": 100,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "hub-100m-monthly",
    "title": "100-Member Single Hub (Monthly)",
    "persona": "Compare annual discount vs monthly cashflow",
    "members": 100,
    "locations": 1,
    "cycle": "monthly"
  },
  {
    "slug": "hub-150m-annual",
    "title": "150-Member Coworking Floor (Annual)",
    "persona": "Ceiling of Coworks Hybrid & Proximity $329",
    "members": 150,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "hub-150m-monthly",
    "title": "150-Member Coworking Floor (Monthly)",
    "persona": "Monthly billing just before tier jump",
    "members": 150,
    "locations": 1,
    "cycle": "monthly"
  },
  {
    "slug": "growth-200m-annual",
    "title": "200-Member Growth Space (Annual)",
    "persona": "Crosses into Optix overage & Proximity $449",
    "members": 200,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "growth-250m-annual",
    "title": "250-Member Campus Floor (Annual)",
    "persona": "Matches Coworks Premium 250-member limit",
    "members": 250,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "large-300m-annual",
    "title": "300-Member Flagship Hub (Annual)",
    "persona": "Single flagship space with high desk turnover",
    "members": 300,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "large-350m-annual",
    "title": "350-Member Flagship Hub (Annual)",
    "persona": "Upper bound of Proximity 251\u2013350 band",
    "members": 350,
    "locations": 1,
    "cycle": "annual"
  },
  {
    "slug": "duo-120m-2loc-annual",
    "title": "2-Site Regional Brand \u00b7 120 Members (Annual)",
    "persona": "Tests per-location multiplication early",
    "members": 120,
    "locations": 2,
    "cycle": "annual"
  },
  {
    "slug": "duo-120m-2loc-monthly",
    "title": "2-Site Regional Brand \u00b7 120 Members (Monthly)",
    "persona": "Two sites on flexible monthly terms",
    "members": 120,
    "locations": 2,
    "cycle": "monthly"
  },
  {
    "slug": "duo-200m-2loc-annual",
    "title": "2-Site Operator \u00b7 200 Members (Annual)",
    "persona": "Balanced downtown + suburban flex spaces",
    "members": 200,
    "locations": 2,
    "cycle": "annual"
  },
  {
    "slug": "trio-300m-3loc-annual",
    "title": "3-Site Operator \u00b7 300 Members (Annual)",
    "persona": "Mid-size portfolio evaluating multi-site fees",
    "members": 300,
    "locations": 3,
    "cycle": "annual"
  },
  {
    "slug": "trio-300m-3loc-monthly",
    "title": "3-Site Operator \u00b7 300 Members (Monthly)",
    "persona": "Quarterly expansion stress test",
    "members": 300,
    "locations": 3,
    "cycle": "monthly"
  },
  {
    "slug": "quad-450m-4loc-annual",
    "title": "4-Site Portfolio \u00b7 450 Members (Annual)",
    "persona": "Portfolio software cost per active member",
    "members": 450,
    "locations": 4,
    "cycle": "annual"
  },
  {
    "slug": "chain-600m-5loc-annual",
    "title": "5-Site Regional Chain \u00b7 600 Members (Annual)",
    "persona": "Multi-site add-on threshold (Nexudus 5 locs)",
    "members": 600,
    "locations": 5,
    "cycle": "annual"
  },
  {
    "slug": "enterprise-1000m-8loc",
    "title": "8-Site Flex Network \u00b7 1,000 Members (Annual)",
    "persona": "Scale comparison vs custom enterprise quotes",
    "members": 1000,
    "locations": 8,
    "cycle": "annual"
  }
];

export const GUIDES: GuideMeta[] = [
  {
    "slug": "coworking-space-management-pricing-2026",
    "title": "Coworking Space Management Software Pricing Guide (2026)",
    "summary": "Compares member-band, location-plus-member, and flat-site pricing across Proximity, Optix, Spacebring, Nexudus, Coworks, Satellite Deskworks, and Cobot."
  },
  {
    "slug": "desk-booking-and-meeting-room-software-fees-2026",
    "title": "Hot-Desk Booking & Meeting Room Display Fees (2026)",
    "summary": "Breaks down per-space, per-active-user, device-license, and scheduling-link fees across Skedda, deskbird, Envoy, Joan, DeskFlex, Officely, Cal.com, and Calendly."
  },
  {
    "slug": "coworking-billing-contracts-and-ops-stack-2026",
    "title": "Coworking Billing, Contracts, Wi-Fi & Ops Stack Cost Guide (2026)",
    "summary": "Models companion costs for guest Wi-Fi portals, e-signatures, accounting, member support, chat, and marketing portals alongside core space software."
  },
  {
    "slug": "open-source-coworking-desk-and-wifi-audit-2026",
    "title": "Open-Source Coworking, Room Booking & Wi-Fi Audit (2026)",
    "summary": "Reviews 11 surviving clean-SPDX GitHub repositories (158,998 stars), notes 1 media-skipped repo, and explains 7 excluded NOASSERTION/NONE projects."
  }
];
