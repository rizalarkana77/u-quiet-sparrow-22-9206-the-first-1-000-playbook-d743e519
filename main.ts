import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The First $1,000 Playbook: sell missed-call rescue to local trades.
const lines: string[] = [
  "Sell missed-call rescue to plumbers, HVAC firms and roofers:",
  "when they miss a call, your AI agent texts back in 30",
  "seconds, qualifies the job, and books it.",
  "Day 1: the agent lists 100 nearby firms whose reviews mention",
  "unanswered phones, builds one demo from a template costing",
  "under $50 (no ads/inventory), records a 60-second",
  "before/after of a lost job being saved.",
  "Days 2-5: the agent sends 25 personalised emails/DMs daily",
  "with it; you take 15-minute calls, close at $250 setup,",
  "paid upfront through a payment link, so cash lands before work.",
  "Maths: 100 contacts at a weak 4% close rate is 4 clients",
  "x $250 = $1,000 in seven days; under $30 fees",
  "still leave the target intact.",
  "Deliver same day: forward missed calls to the agent, load",
  "prices and area, test one live call with the owner.",
  "Start today: list 20 firms, send the demo",
  "to the first five before lunch; chase non-replies on day 6.",
];

const entry: string = lines.join(" ");

function outputDir(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const dir: string = outputDir();
  mkdirSync(dir, { recursive: true });
  const target: string = join(dir, "entry.txt");
  writeFileSync(target, entry + "\n", "utf8");
}

main();
