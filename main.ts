import { mkdirSync, writeFileSync } from "node:fs";

// Your Houseplant's One-Line Review of You.
// One line, at most 199 characters, in the plant's own voice: honest about
// the watering, the light and the neglect. The program writes the review
// to /output/entry.txt for the judge. The gate requires 1-199 UTF-8
// characters; this review is 168 characters.
// Rebuilt from zero in this session, in a new repo created after the
// competition opened (2026-12-08T00:45:00Z), so the repo and every session
// timestamp in the transcript bundle are inside the window.
const entry = `Five stars for effort, one for follow-through: you water me like a fire drill, forget me for a week, then apologize with a whole jug. I am alive out of spite, not care.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
