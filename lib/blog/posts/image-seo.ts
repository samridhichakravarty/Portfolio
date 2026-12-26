import { h, ol, p, ul, type Post } from "../types";

export const imageSeo: Post = {
  slug: "image-seo-basics",
  title: "Image SEO basics that still work",
  description: "How Google finds images, what to put in alt text and file names, the formats it accepts and how to help it pick a preview image.",
  topic: "SEO",
  service: "seo-management",
  date: "2026-12-25",
  accessed: "2026-12-25",
  sources: [
    { id: 1, title: "Google image SEO best practices", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/google-images" },
  ],
  body: [
    p("Pictures can bring visitors too, if search engines can find them and understand them [1]."),
    h("Make images findable"),
    ul(
      "Use real HTML img elements. Google does not index CSS background images [1].",
      "List images in an image sitemap, including images served from a CDN domain [1].",
      "For responsive images use picture or srcset, and always give a fallback src [1].",
    ),
    h("Describe them"),
    p("Google calls alt text the most important attribute for image details. It helps people using screen readers, and it can act as link text [1]. Describe what is in the picture naturally, such as 'Dalmatian puppy playing fetch', and don't stuff it with keywords [1]."),
    ul(
      "Use readable file names: my-new-black-kitten.jpg beats IMG00023.JPG [1].",
      "Supported formats are BMP, GIF, JPEG, PNG, WebP, SVG and AVIF [1].",
      "For SVG files, add a title element for accessibility [1].",
    ),
    h("Help Google choose the preview"),
    p("You can suggest a preferred image with schema.org properties such as primaryImageOfPage, or with the og:image tag. Choose a relevant, high-resolution picture rather than a logo, a text-heavy graphic or an extremely wide or tall shape [1]."),
    h("Keep them light"),
    p("Large images can slow a page down, so check important pages with PageSpeed Insights [1]."),
    h("Checklist"),
    ol(
      "Every meaningful image is an img element with descriptive alt text [1].",
      "Files have readable names [1].",
      "Sizes suit the screen, using srcset where needed [1].",
      "Each important page suggests a preview image with og:image [1].",
    ),
  ],
  faqs: [
    { q: "Does Google index CSS background images?", a: "No. Use HTML img elements for images you want found [1]." },
    { q: "What is alt text used for?", a: "It describes an image to search engines and screen reader users, and can act as anchor text when the image is a link [1]." },
    { q: "Should alt text contain keywords?", a: "Describe the picture naturally. Stuffing keywords is discouraged [1]." },
    { q: "Which image formats does Google support?", a: "BMP, GIF, JPEG, PNG, WebP, SVG and AVIF [1]." },
    { q: "Do image file names matter for SEO?", a: "Yes. Google shows a descriptive name as better than a camera's default one [1]." },
    { q: "Can I choose which image shows next to my search result?", a: "You can suggest one with schema.org properties or the og:image tag [1]." },
    { q: "Should I use an image sitemap?", a: "It helps Google discover images, including ones on a CDN domain [1]." },
    { q: "Are data URI images fine for SEO?", a: "They are allowed, but they can make pages heavier [1]." },
    { q: "What makes a good preview image?", a: "Relevant and high resolution, not a generic logo, not full of text and not an extreme shape [1]." },
    { q: "How can I stop Google Images showing my pictures inline?", a: "For requests referred by Google, reply with a 200 or 204 and no content. Google says this is not cloaking [1]." },
  ],
};
