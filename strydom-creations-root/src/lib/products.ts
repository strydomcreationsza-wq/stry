export type ProductKind = "checkout" | "whatsapp";

export interface ProductPage {
  /** URL slug under /products/ */
  id: string;
  name: string;
  blurb: string;
  kind: ProductKind;
  /** checkout pages: where the order button leads */
  ctaHref?: string;
  ctaLabel?: string;
  /** Short price label, e.g. "From R350". Shown on the accordion row and product page. */
  priceNote?: string;
  /** Optional downloadable catalogue */
  pdfHref?: string;
  pdfLabel?: string;
  /** Optional link to a full catalogue page on the site */
  catalogueHref?: string;
  catalogueLabel?: string;
  /** Mockup photos. Empty = "photos coming soon" placeholders until Cindy sends mockups. */
  images: { src: string; alt: string }[];
  /** Show a single "Coming soon" panel instead of image placeholders */
  comingSoon?: boolean;
}

export interface ProductCategory {
  id: string;
  name: string;
  blurb: string;
  /** standalone = no sub-list; the heading links straight to its single page */
  standalone?: boolean;
  subs: ProductPage[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "story-books",
    name: "Customise Story Books",
    blurb: "Personalised stories where your child — or your memories — star in the book.",
    subs: [
      {
        id: "children",
        name: "Children's Storybooks",
        blurb:
          "A personalised learning adventure starring your child — their name, photos, language and a gentle life lesson woven into the story. A5 soft-cover or A4 hardcover.",
        kind: "checkout",
        ctaHref: "/shop/adventure",
        ctaLabel: "Create a storybook",
        priceNote: "From R350 · A4 hardcover from R700",
        images: [
          { src: "/images/mockup-story-danie.jpg", alt: "Personalised storybook — Danie en die Verlore Skaapkoning" },
          { src: "/images/mockup-story-christian.jpg", alt: "Personalised storybook — Christian Brave Little Explorer" },
          { src: "/images/safari-theme.jpg", alt: "Afrika Safari themed storybook" },
          { src: "/images/ocean-theme.jpg", alt: "Ocean Explorer themed storybook" },
        ],
      },
      {
        id: "memory-books",
        name: "Memory Books",
        blurb:
          "A keepsake book of your family's favourite moments — personalised with names, dates and the memories you never want to forget.",
        kind: "checkout",
        ctaHref: "/shop/occasions/memory-book",
        ctaLabel: "Start a memory book",
        priceNote: "From R350",
        images: [
          { src: "/images/occasion-memory-book.jpg", alt: "Family memory keepsake book" },
        ],
      },
      {
        id: "learning-books",
        name: "Learning Books",
        blurb:
          "Fun educational books that make learning feel like play — letters, numbers, shapes and early skills. A5 soft-cover from R200 · A4 soft-cover from R280.",
        kind: "whatsapp",
        priceNote: "From R200",
        images: [
          { src: "/images/mockup-learning.jpg", alt: "Personalised school readiness learning book" },
        ],
      },
    ],
  },
  {
    id: "colour-activity",
    name: "Customised Colour-in & Activity Books",
    blurb: "Colouring and activity fun, personalised with your child's name and favourite things.",
    subs: [
      {
        id: "colour-in-books",
        name: "Colour-in Books",
        blurb:
          "Colouring books made just for your child — their name on the cover and pages themed around what they love most. A5 from R60 · A4 from R80.",
        kind: "whatsapp",
        priceNote: "From R60",
        images: [
          { src: "/images/mockup-coloring.jpg", alt: "Personalised A4 colour-in book with your child's name on the cover" },
        ],
      },
      {
        id: "activity-books",
        name: "Activity Books",
        blurb:
          "Puzzles, mazes, tracing, counting and quiet-time activities — personalised for your child's age and interests. A4 from R80.",
        kind: "whatsapp",
        priceNote: "From R80",
        images: [
          { src: "/images/mockup-activity.jpg", alt: "Personalised activity book — maths fun, word search and colouring pages" },
        ],
      },
      {
        id: "bulk-colouring",
        name: "Bulk Colouring Books",
        blurb:
          "A5 colouring books in bulk — perfect for schools, party packs and events. 15-page book R20 each · 30-page book R30 each (minimum order of 20 copies).",
        kind: "whatsapp",
        priceNote: "R20–R30 each (min 20 copies)",
        images: [
          { src: "/images/mockup-coloring.jpg", alt: "Personalised colouring book — available in bulk for schools and parties" },
        ],
      },
    ],
  },
  {
    id: "special-occasion",
    name: "Special Occasion Books",
    blurb: "Keepsake books for the days that matter — made to be opened with tears and smiles.",
    subs: [
      {
        id: "mothers-day",
        name: "Mother's Day",
        blurb:
          "A heartfelt storybook celebrating Mom — personalised with your child's name and favourite moments together.",
        kind: "checkout",
        ctaHref: "/shop/occasions/mothers-day",
        ctaLabel: "Order for Mother's Day",
        priceNote: "From R350",
        images: [{ src: "/images/mockup-mothersday.jpg", alt: "Mother's Day keepsake book — Mamma, dankie vir al jou liefde" }],
      },
      {
        id: "fathers-day",
        name: "Father's Day",
        blurb: "A warm adventure story celebrating Dad, made just for your family.",
        kind: "checkout",
        ctaHref: "/shop/occasions/fathers-day",
        ctaLabel: "Order for Father's Day",
        priceNote: "From R350",
        images: [{ src: "/images/mockup-fathersday.jpg", alt: "Father's Day keepsake book — Pappa, dankie vir al die avonture" }],
      },
      {
        id: "valentines-day",
        name: "Valentine's Day",
        blurb:
          "A romantic little keepsake book for your person — your names, your story and your favourite memories.",
        kind: "checkout",
        ctaHref: "/shop/occasions/valentines-day",
        ctaLabel: "Order for Valentine's Day",
        priceNote: "From R350",
        images: [
          { src: "/images/mockup-valentines.jpg", alt: "Valentine's Day keepsake book — Ons Liefdesverhaal" },
        ],
      },
      {
        id: "christmas",
        name: "Christmas",
        blurb:
          "A magical Christmas storybook starring your family — the gift under the tree that gets read all year.",
        kind: "checkout",
        ctaHref: "/shop/occasions/christmas",
        ctaLabel: "Order for Christmas",
        priceNote: "From R350",
        images: [{ src: "/images/mockup-christmas.jpg", alt: "Christmas family keepsake book — Ons Kersfees as 'n Familie" }],
      },
      {
        id: "more-occasions",
        name: "More Occasions",
        blurb: "Anniversaries, birthdays, welcome-baby and other milestones — browse the full occasion collection.",
        kind: "checkout",
        ctaHref: "/shop/occasions",
        ctaLabel: "Browse occasion books",
        priceNote: "From R350",
        images: [
          { src: "/images/mockup-anniversary.jpg", alt: "Anniversary keepsake book — To My Wife, Celebrating 30 Years of Marriage" },
          { src: "/images/occasion-birthday.jpg", alt: "Birthday celebration book" },
        ],
      },
    ],
  },
  {
    id: "journals-notebooks",
    name: "Customise Journals & Notebooks",
    blurb: "Beautiful journals and notebooks with your name, quote or design on the cover.",
    subs: [
      {
        id: "notebooks",
        name: "Notebooks",
        blurb:
          "Everyday notebooks customised with a name, quote or design — perfect for school, work or gifts.",
        kind: "whatsapp",
        priceNote: "From R180",
        images: [
          { src: "/images/mockup-notebook-michael.jpg", alt: "Personalised notebook — Michael's Notebook adventure cover" },
          { src: "/images/mockup-notebook-kaylin.jpg", alt: "Personalised notebook — Kaylin se notas floral cover" },
          { src: "/images/mockup-journal-prayer.jpg", alt: "Personalised journal — Strydom Family Prayer Journal" },
        ],
      },
      {
        id: "art-books",
        name: "Art Books",
        blurb: "Sketchbooks and art journals with personalised covers for your little (or big) artist.",
        kind: "whatsapp",
        priceNote: "From R180",
        images: [
          { src: "/images/mockup-art-emily.jpg", alt: "Personalised art book — Emily's Art Book unicorn cover" },
          { src: "/images/mockup-art-meliah.jpg", alt: "Personalised art book — Meliah's Art Book bunny cover" },
        ],
      },
      {
        id: "special-request",
        name: "Special Request",
        blurb: "Have something specific in mind? Tell us your idea and we'll create it with you.",
        kind: "whatsapp",
        priceNote: "Price on request",
        images: [
          { src: "/images/mockup-special-preek.jpg", alt: "Special request example — Pastoor Strydom Preek notas 2027" },
        ],
      },
    ],
  },
  {
    id: "non-custom-stories",
    name: "Non-Customised Stories",
    blurb: "Ready-made storybooks, ready to enjoy — no personalisation needed.",
    standalone: true,
    subs: [
      {
        id: "non-custom-stories",
        name: "Non-Customised Stories",
        blurb:
          "Beautiful ready-made storybooks you can order as they are — lovely gifts with no waiting on personalisation.",
        kind: "whatsapp",
        comingSoon: true,
        images: [],
      },
    ],
  },
  {
    id: "photo-books",
    name: "Photo Books",
    blurb: "Your favourite photos, printed in a beautiful keepsake photo book.",
    standalone: true,
    subs: [
      {
        id: "photo-books",
        name: "Photo Books",
        blurb:
          "Turn your camera roll into a coffee-table keepsake — you send the photos, we design and print the book.",
        kind: "whatsapp",
        priceNote: "From R980",
        images: [
          { src: "/images/mockup-photobook-micah.jpg", alt: "Baby's first year photo book — Micah, From Birth to 1 Year Old" },
        ],
      },
    ],
  },
  {
    id: "softplay",
    name: "Softplay Sets",
    blurb: "Soft, safe play sets for little ones — parties, playrooms and more.",
    standalone: true,
    subs: [
      {
        id: "softplay",
        name: "Softplay Sets",
        blurb:
          "Softplay sets for toddlers — soft, safe and so much fun. Browse the full catalogue, then message us to order or ask about availability.",
        kind: "whatsapp",
        priceNote: "From R750",
        catalogueHref: "/softplay",
        catalogueLabel: "View full catalogue with prices",
        pdfHref: "/files/softplay-catalogue.pdf",
        pdfLabel: "Download softplay catalogue (PDF)",
        images: [
          { src: "/images/softplay-white-set.jpg", alt: "White softplay set with ball pit on a lawn" },
          { src: "/images/softplay-pastel-set.jpg", alt: "Pastel softplay set with tunnel and blocks" },
        ],
      },
    ],
  },
];

export type CataloguePage = ProductPage & { categoryName: string };

export const ALL_PRODUCT_PAGES: CataloguePage[] = PRODUCT_CATEGORIES.flatMap((cat) =>
  cat.subs.map((sub) => ({ ...sub, categoryName: cat.name })),
);

export function getProductPage(id: string): CataloguePage | undefined {
  return ALL_PRODUCT_PAGES.find((p) => p.id === id);
}
