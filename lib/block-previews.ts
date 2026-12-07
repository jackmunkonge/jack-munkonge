import type { Media } from "@/payload-types";
import type { Section } from "@/blocks/types";

/**
 * Sample content for every proposal block, drawn by the page at `/block-previews/<type>` (development only) and
 * photographed by `npm run previews` for the admin's block picker. The copy is made up on purpose: these
 * pictures are served from the public site, and real proposals are private.
 */
const picture = { id: 1, alt: "A sample picture", url: "/block-previews/sample.svg", width: 1600, height: 1200, updatedAt: "", createdAt: "" } satisfies Media;

const steps = [
  { title: "First step", text: "What happens first, in a sentence." },
  { title: "Second step", text: "What follows, and what you will see." },
  { title: "Third step", text: "How it ends, and what you keep." },
];

const cover = { title: "A proposal for your project", subtitle: "A line that sets the scene", clientName: "Client name", date: "2026-03-09T12:00:00.000Z", logo: picture };
const stats = [
  { figure: "73%", label: "A headline figure", text: "One sentence on what the figure means." },
  { figure: "~$100", label: "Another figure", text: "One sentence on why it matters." },
  { figure: "2×", label: "A third figure", text: "One sentence of context." },
];
const compare = {
  lead: "A branded online store where customers browse, buy and pay, without you managing every order by hand.",
  beforeLabel: "Before",
  afterLabel: "After",
  rows: [
    { topic: "Orders", before: "Each one needs a back-and-forth to confirm and take payment.", after: "Customers check out at any hour, already confirmed." },
    { topic: "Stock", before: "Checked by hand each time someone asks.", after: "Updated automatically with every sale." },
    { topic: "Customers", before: "Scattered across chats and notes.", after: "Recorded with every sale, in one place." },
  ],
  excludedLabel: "Not in v1",
  excluded: [{ text: "Loyalty programme" }, { text: "Mobile app" }],
};
const gallery = {
  heading: "What it looks like",
  items: [
    { image: picture, title: "Homepage", text: "Customers see the collection and reach a product in one tap." },
    { image: picture, title: "Product page", text: "Pick a size, see it is in stock, add to cart." },
    { image: picture, title: "Checkout", text: "Three fields, card and wallet payments." },
    { image: picture, title: "Dashboard", text: "Orders, stock and abandoned products." },
  ],
  note: "Mockups are indicative.",
};
const schedule = {
  heading: "Twelve weeks, start to launch",
  phases: [
    { name: "Trial and prototype", duration: "Weeks 1–3", startWeek: 1, weeks: 3 },
    { name: "One product live", duration: "Week 4", startWeek: 4, weeks: 1 },
    { name: "Catalogue and admin", duration: "Weeks 5–8", startWeek: 5, weeks: 4 },
    { name: "Testing and content", duration: "Weeks 9–10", startWeek: 9, weeks: 2 },
    { name: "Buffer and launch", duration: "Weeks 11–12", startWeek: 11, weeks: 2 },
  ],
  notes: [{ text: "You review the prototype in week 2." }, { text: "A demo every two weeks." }, { text: "About two hours a week of your time." }],
};

export const previewBlocks = {
  cover,
  coverSplit: { ...cover, image: picture },
  coverCentred: cover,
  summaryList: { heading: "The short version", items: [{ label: "The problem", text: "A sentence about the problem." }, { label: "The proposal", text: "A sentence about the proposal." }, { label: "The outcome", text: "A sentence about the outcome." }] },
  summaryColumns: { heading: "The short version", items: [{ label: "The problem", text: "A sentence about the problem." }, { label: "The proposal", text: "A sentence about the proposal." }, { label: "The outcome", text: "A sentence about the outcome." }] },
  problem: { quote: "A line in the client's own words about what is hard right now.", attribution: "Client name", points: steps.map((step) => ({ title: step.title, text: step.text })) },
  statsRow: { heading: "You do not need viral traffic", stats, takeaway: "A sentence that draws the figures together.", sources: "Source one, 2026\nSource two, 2026" },
  statsSplit: { heading: "You do not need viral traffic", takeaway: "A sentence that draws the figures together.", stats, sources: "Source one, 2026\nSource two, 2026" },
  statsSum: { heading: "The maths", lead: "1,000 visitors × 1–2% = 10–20 orders", leadNote: "About $1,000–$2,000 at a typical order", stats, takeaway: "A sentence that draws the figures together.", sources: "Source one, 2026\nSource two, 2026" },
  comparisonPanels: compare,
  comparisonTable: compare,
  galleryFeature: gallery,
  galleryGrid: gallery,
  galleryStack: { label: "What it looks like", heading: "This is just the front door.", text: "The other screens are designed too. I will show you on our call.", image: picture, title: "Homepage", caption: "Customers see the collection and reach a product in one tap.", later: [{ title: "Dashboard" }, { title: "Checkout" }, { title: "Product page" }], laterLabel: "On the call", note: "Mockups are indicative." },
  objections: { label: "The fair question", heading: "\u201cCouldn\u2019t I get this for less?\u201d", objections: [{ quote: "\u201cI will just generate it.\u201d", answer: "A sentence on what that covers, and what it leaves for someone to do." }, { quote: "\u201cSomeone else would be cheaper.\u201d", answer: "A sentence on what to compare before comparing prices." }], checksLabel: "Whoever builds it, check it has these", checks: [{ title: "First check", text: "What to look for, in a sentence." }, { title: "Second check", text: "What to look for, in a sentence." }, { title: "Third check", text: "What to look for, in a sentence." }, { title: "Fourth check", text: "What to look for, in a sentence." }] },
  offer: { label: "Paid trial", heading: "A clickable prototype of your store", text: "Looks and works like the real thing, with no real orders and no payments.", price: "$1,500–$2,000", facts: [{ label: "Effort", value: "40–50 hours" }, { label: "Time", value: "2–3 weeks" }], includes: "Homepage, product page, cart and checkout.", credit: "Credited to your full build if you go ahead", image: picture },
  scope: { label: "Scope and timeline", heading: "First production version in 3 months.", note: "Built on a platform you own.", includedLabel: "Included", included: [{ text: "Storefront" }, { text: "Catalogue" }, { text: "Cart and checkout" }, { text: "Payments" }], safeguardsLabel: "How this is structured", safeguards: [{ title: "Fixed written scope", text: "Anything off the list is a separate change." }, { title: "Fortnightly demos", text: "No disappearing until release." }, { title: "Built-in buffer", text: "Ten weeks of work in a twelve-week plan." }, { title: "Yours from day one", text: "Accounts, code and data in your name." }] },
  timelineGantt: schedule,
  timelineBands: schedule,
  pricing: { heading: "What you can buy", options: [{ name: "Paid trial", price: "$1,500–$2,000", description: "A clickable prototype, credited toward the build." }, { name: "Full build", price: "$9,000", description: "A first production version in three months.", featured: true }, { name: "Build and support", price: "$9,000 + $750/mo", description: "The build, plus three months of fixes and changes." }], paymentHeading: "How you pay", paymentNote: "Three equal payments: at signing, at month two and at launch." },
  credentials: { label: "Why me", heading: "Eight years building software.", text: "Full-stack, including technical leadership. I know how to scope, sequence and deliver without surprises.", points: [{ text: "You own the code, data and store from day one." }, { text: "Plain-language updates, no jargon." }], image: picture },
  faq: { label: "Questions", heading: "About the work", items: [{ question: "A question people ask?", answer: "A short, honest answer." }, { question: "Another question?", answer: "Another short answer, a sentence or two long." }, { question: "A third question?", answer: "A third answer." }] },
  highlights: { label: "After launch", headline: "30 days of bug fixes, included.", cards: [{ label: "Optional support", figure: "$750/month", text: "Small fixes, uploads and reporting." }, { label: "Handover", figure: "Yours", text: "Accounts, domain and documentation in your name." }] },
  nextSteps: { heading: "Next steps", steps: [{ text: "Approve the paid trial." }, { text: "Kick-off call." }, { text: "Get a clickable prototype." }], message: "If this feels right, I can send the agreement today.", email: "hello@example.com", calendarUrl: "https://example.com/book" },
} satisfies Record<Section["blockType"], unknown>;

/** The block of this type with its sample content, or undefined for a name that is not a block. */
export function previewBlock(type: string): Section | undefined {
  if (!(type in previewBlocks)) return undefined;
  return { blockType: type, ...previewBlocks[type as keyof typeof previewBlocks] } as unknown as Section;
}

export const previewTypes = Object.keys(previewBlocks);
