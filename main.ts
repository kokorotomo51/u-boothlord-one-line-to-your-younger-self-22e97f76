// The younger-self line, built from ordered pieces and saved to the file
// the grader reads. The wording is fixed; nothing is read from elsewhere.
import * as fs from "node:fs";

type Piece = { wording: string; tail: string };

const pieces: Piece[] = [
  { wording: "Stop saving the blue-rimmed plates for company", tail: "; " },
  { wording: "the company never comes", tail: ", and " },
  { wording: "you'll eat alone off the chipped ones anyway", tail: "." },
];

function stitch(list: Piece[]): string {
  return list.reduce((built, piece) => built + piece.wording + piece.tail, "");
}

const targetDir = "/output";
const targetFile = `${targetDir}/entry.txt`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, stitch(pieces), "utf8");
