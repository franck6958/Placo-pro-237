import type { Metadata } from "next";
import { CityLanding } from "@/components/city-landing";
import { CITIES } from "@/lib/cities";
import { pageMeta } from "@/lib/seo";

const city = CITIES.find((c) => c.slug === "faux-plafond-yaounde")!;

export const metadata: Metadata = pageMeta({ title: city.title, description: city.description, path: `/${city.slug}` });

export default function Page() {
  return <CityLanding city={city} />;
}
