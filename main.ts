// Draft notes: v1 opened with star ratings alone (slow). v2 seats
// the detector first ("Ceiling seat"), then charcoal bread and a
// chicken-triggered solo build the scene, ending on the grievance:
// a whole dinner screamed through, not one bite offered. 132/180.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const line =
  "Ceiling seat, five stars: garlic bread turned to charcoal, chicken summoned my solo, and I screamed through dinner without one bite.";

if (line.length > CAP) throw new Error(`${line.length} chars over cap ${CAP}`);
if (line.includes("\n")) throw new Error("entry must be a single line");
// A padded line would waste cap characters without adding a joke.
if (line.trim() !== line) throw new Error("entry must not have leading/trailing spaces");

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length} of ${CAP}`);
