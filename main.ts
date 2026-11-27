// One line to a younger self: three fragments joined in two stages,
// written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The fragments, in the order they are spoken.
const HABIT = "Stop saving the blue-rimmed plates for company";
const TURN = "the company never comes";
const STING = "you'll eat alone off the chipped ones anyway";

// The punctuation that binds the fragments: a semicolon after the habit,
// ", and" before the sting, and a closing period.
const SEMICOLON = "; ";
const AND_JOIN = ", and ";
const FULL_STOP = ".";

// Stage one: the habit and the turn, separated by a semicolon.
function joinFirstTwo(habit: string, turn: string): string {
  return `${habit}${SEMICOLON}${turn}`;
}

// Stage two: the sting is appended with ", and" and closed with a period.
function finishLine(head: string, sting: string): string {
  return `${head}${AND_JOIN}${sting}${FULL_STOP}`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, finishLine(joinFirstTwo(HABIT, TURN), STING), "utf8");
