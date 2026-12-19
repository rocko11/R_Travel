import { DESTINATIONS } from "@/lib/destinations";
import { BRAND, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const guides = DESTINATIONS.map(
    (d) => `- [${d.name} travel guide](${SITE_URL}/destinations/${d.slug}): ${d.tagline}`,
  ).join("\n");
  const body = `# ${BRAND}

> ${BRAND} (${SITE_URL}) is an online travel agency for booking flights from 300+ airlines, hotels worldwide and private jets, with free destination guides. Prices shown include taxes and the service fee, and flights and hotels check out in one place.

## Book
- [Flights](${SITE_URL}/): search and book airline tickets
- [Hotels](${SITE_URL}/hotels): hotels worldwide with live rates
- [Private jets](${SITE_URL}/jets): estimates by aircraft size and quote requests
- [Tours](${SITE_URL}/tours), [Cars](${SITE_URL}/cars), [Cruises](${SITE_URL}/cruises)

## Help
- [FAQ](${SITE_URL}/faq): booking, pricing, changes and contact
- [How it works](${SITE_URL}/how-it-works)
- [About ${BRAND}](${SITE_URL}/about)

## Destination guides
Each guide covers top attractions, where to stay, getting around, events, food, tours and entry requirements.
${guides}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
