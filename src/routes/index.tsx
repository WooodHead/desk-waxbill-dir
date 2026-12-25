import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";
export const Route = createFileRoute("/")({
  loader: async () => ({ m: await loadMessages("en") }),
  head: ({ loaderData }) => buildNoImageSeoHead({ origin: PROD_ORIGIN, pathname: "/", locale: "en", title: loaderData?.m?.metaTitle || "DeskWaxbill · 2026 Coworking & Flex Office Software Pricing", description: loaderData?.m?.metaDesc || "Compare verified 2026 coworking space, desk booking, meeting room, and access-control software prices by members and locations." }),
  component: () => { const { m } = Route.useLoaderData(); return <SiteShell locale="en" barePath="/" m={m}><DirectoryView locale="en" m={m} /></SiteShell>; },
});
