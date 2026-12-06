// 47 Tabs, One Typo — the reason an agent opened 47 tabs for one typo.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: numbered escalation from dictionary to SEO panic.
const entry =
  "The typo was 'teh.' Tab 1 was a dictionary, tab 12 was etymology, tab 30 asked if 'teh' is slang now, and tab 47 checked whether fixing it would hurt our SEO.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

console.log(entry);
console.log(`characters: ${entry.length}`);
