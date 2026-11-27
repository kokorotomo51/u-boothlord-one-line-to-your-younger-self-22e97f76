// One line to a younger self, assembled from its three beats and
// written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The three beats of the line: the habit, the turn, the sting.
const BEATS: { habit: string; turn: string; sting: string } = {
  habit: "Stop saving the blue-rimmed plates for company",
  turn: "the company never comes",
  sting: "you'll eat alone off the chipped ones anyway",
};

function assemble(beats: typeof BEATS): string {
  return `${beats.habit}; ${beats.turn}, and ${beats.sting}.`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, assemble(BEATS), "utf8");
