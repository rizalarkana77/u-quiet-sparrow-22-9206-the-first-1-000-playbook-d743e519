// The First $1,000 Playbook: sell one narrow agent outcome, not "AI".
// Local trades (plumbers, dentists, salons) lose jobs to missed calls
// and slow replies. A template agent that texts back missed calls,
// answers FAQs, books appointments, and asks for reviews is easy to
// demo, easy to deliver in 48 hours, and worth a $250 setup fee paid
// upfront. Four clients in seven days is the whole target: outreach
// volume (100 businesses), a live demo on their own number, and a
// payment link before any custom work. Costs stay under $50: a domain
// and email plus API credits; no ads, no inventory, no course. The
// first week is free so the only decision is the $250 setup fee.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = [
  "Sell missed-call rescue to local trades: an AI agent that texts back",
  "missed calls in 30 seconds, answers price/hours FAQs, books the job,",
  "and asks for a review after. Day 1: build one template demo (no-code",
  "agent + a test number); cost under $50 for domain, email, API credits.",
  "Days 2-5: list 100 plumbers, dentists, and salons with 4+ star reviews",
  "but no online booking; walk in or DM each owner a 60-second demo on",
  "their own phone: 'Call your shop, don't answer, watch it reply.'",
  "Offer: $250 setup paid upfront by payment link, first week free,",
  "cancel anytime; deliver within 48 hours from the template.",
  "Four yeses = $1,000 landed by card the same day they sign.",
  "Days 6-7: onboard each client, screenshot the first rescued",
  "booking, and ask for one referral plus a $99/month plan after week one.",
].join(" ");

const length = [...plan].length;
if (length < 1 || length > 900) {
  throw new Error(`gate: entry.txt must be 1-900 characters, got ${length}`);
}
for (const required of ["$250", "$1,000", "100", "48 hours", "payment link"]) {
  if (!plan.includes(required)) {
    throw new Error(`plan must state ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), plan + "\n", "utf8");
console.log(`entry.txt written: ${length} characters`);
