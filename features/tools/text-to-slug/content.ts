import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Text to Slug Converter turns any title, headline or phrase into a clean, URL-friendly slug. It strips accents, removes special characters, replaces spaces with hyphens (or underscores) and trims the result to your preferred length — the standard format used by WordPress, Next.js, Rails and most modern web stacks.",
  howToUse: [
    "Type or paste a title, article heading or product name into the input field.",
    "Pick a separator (hyphen or underscore), set a maximum length if you need one, and toggle lowercase.",
    "Read the slug in the result box — it updates live as you type.",
    "Copy the slug with one click and use it in your URL, file name or CMS.",
  ],
  useCases: [
    "Creating SEO-friendly URLs for blog posts, articles and pages.",
    "Generating file names for images and documents from their titles.",
    "Building clean identifiers for database records or API endpoints.",
    "Normalizing tags, categories and product names across a website or store.",
    "Preparing markdown anchors and section IDs for documentation.",
  ],
  faq: [
    {
      q: "What makes a good slug?",
      a: "A good slug is short, lowercase, uses hyphens between words, and contains only letters, numbers and the separator. It should summarize the page in a few keywords — for example 'why-cats-purr' instead of 'the_amazing_reasons_why_cats_purr_at_night_2024'.",
    },
    {
      q: "Why hyphen or underscore?",
      a: "Hyphens are the convention for web URLs (Google treats them as word separators, and unders�ores as word joiners in some cases). Underscores are still common for database keys and file names. This tool lets you choose either.",
    },
    {
      q: "What happens to special characters and accents?",
      a: "Accented characters are converted to their base Latin letters (é → e, ü → u). Ampersands become the word 'and', and any remaining non-alphanumeric characters are replaced by your chosen separator, then collapsed so you never get double separators.",
    },
    {
      q: "Is this the same format WordPress uses?",
      a: "Yes — the default WordPress permalink format is exactly this: lowercase words separated by hyphens. Slugs produced here work directly in WordPress, Next.js dynamic routes, and most CMS systems.",
    },
  ],
  privacyNote:
    "This tool runs entirely in your browser. The text you type is never transmitted, stored or logged.",
}