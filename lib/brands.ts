// Brands you have worked with. The home page shows this strip only when the list has entries.
// Example: { name: "Brand name", did: "Website and SEO", url: "https://brand.example" }

export type Brand = { name: string; did: string; url?: string };

export const BRANDS: Brand[] = [
  { name: "Atlass Partners", did: "Engineering and company websites" },
  { name: "Gourav Lifters", did: "Website and SEO" },
];
