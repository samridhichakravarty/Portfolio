import { asiaPacific } from "./cities-asia";
import { americas } from "./cities-americas";
import { europe } from "./cities-europe";
import { middleEastAfrica } from "./cities-mea";
import { countries } from "./countries";
import { SOURCES } from "./sources";
import type { Place, PlaceInput, Region } from "./types";

export type { Place, Region } from "./types";

const withSources = (p: PlaceInput): Place => ({
  ...p,
  sources: p.sources.map((key, i) => ({ id: i + 1, ...SOURCES[key] })),
});

export const COUNTRIES: Place[] = countries.map(withSources);
export const CITIES: Place[] = [...americas, ...europe, ...middleEastAfrica, ...asiaPacific].map(withSources);
export const PLACES: Place[] = [...COUNTRIES, ...CITIES];

export const REGIONS: Region[] = ["Asia and Pacific", "Middle East and Africa", "Europe", "Americas"];

export const PLACE_BASE = "/freelance-web-developer";
export const placeHref = (p: Pick<Place, "slug">) => `${PLACE_BASE}/${p.slug}`;
export const getPlace = (slug: string) => PLACES.find((p) => p.slug === slug);
export const citiesIn = (country: string) => CITIES.filter((c) => c.country === country);

export function placeTitle(p: Place) {
  return `Freelance web developer for ${p.name}`;
}
