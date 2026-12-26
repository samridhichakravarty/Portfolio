import { h, ol, p, ul, type Post } from "../types";

export const localSearch: Post = {
  slug: "local-search-relevance-distance-prominence",
  title: "Local search: relevance, distance and prominence",
  description: "How Google ranks nearby businesses, what you can improve on your Business Profile, and what money cannot buy.",
  topic: "Local SEO",
  service: "seo-management",
  date: "2026-12-25",
  accessed: "2026-12-25",
  sources: [
    { id: 1, title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
  ],
  body: [
    p("When someone searches for a clinic or a café near them, Google shows local results on Search and Maps. Google says these are mainly based on relevance, distance and popularity, and explains the third under the heading of prominence [1]."),
    h("The three factors"),
    ul(
      "Relevance: how well your Business Profile matches what the person is looking for [1].",
      "Distance: how far you are from the searcher. If they have not shared a location, Google uses what it knows about where they are [1].",
      "Prominence: how well known your business is. Links from other websites and your reviews feed into it [1].",
    ),
    h("You cannot buy a better spot"),
    p("Google states that there is no way to request or pay for a better local ranking [1]."),
    h("What you can do"),
    ol(
      "Verify your business so Google knows you are allowed to represent it [1].",
      "Fill everything in: address if customers visit, opening hours including holidays, category and attributes such as parking or Wi-Fi [1].",
      "Update it when anything changes [1].",
      "Reply to reviews, which shows you value feedback [1].",
      "Add photos and videos of your place and your work [1].",
      "If you run a shop, add in-store products where that option is available [1].",
    ),
    h("For your business"),
    p("You cannot move closer to every searcher, so put your effort into the two factors you can influence. Describe what you actually do in plain words, ask real customers for honest reviews and get mentioned by local organisations that link to you."),
  ],
  faqs: [
    { q: "How does Google rank local businesses?", a: "Mainly by relevance, distance and prominence [1]." },
    { q: "Can I pay Google to rank higher in local results?", a: "No. Google says there is no way to request or pay for a better local ranking [1]." },
    { q: "What does prominence mean in local search?", a: "How well known a business is, based partly on links to it and the number of reviews [1]." },
    { q: "Do Google reviews help local ranking?", a: "More reviews and positive ratings can help [1]." },
    { q: "Should a business reply to its reviews?", a: "Yes. Google suggests replying to show that you value feedback [1]." },
    { q: "What should a Business Profile include?", a: "Your address if customers visit, hours including special hours, category and useful attributes [1]." },
    { q: "Why verify a Google Business Profile?", a: "Verification tells Google you are authorised to represent the business and makes it more likely to show [1]." },
    { q: "Do photos on a Business Profile matter?", a: "Google recommends adding photos and videos [1]." },
    { q: "Can I change how far away my business appears?", a: "Distance depends on where the searcher is, so work on relevance and prominence instead [1]." },
    { q: "Where do local results show up?", a: "On Google Search and Google Maps [1]." },
  ],
};
