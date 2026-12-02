import { readFile } from "node:fs/promises";
import { checkGrounding } from "./dist/checker.mjs";
import { examples } from "./dist/examples.mjs";

const args = process.argv.slice(2);
let output;
try {
  if (args.length === 0) {
    output = examples.map(({ name, reference, answer }) => ({
      name, reference, answer, results: checkGrounding(reference, answer)
    }));
  } else if (args.length === 2) {
    const [reference, answer] = await Promise.all(args.map(path => readFile(path, "utf8")));
    output = checkGrounding(reference, answer);
  } else {
    throw new Error("Usage: node check.mjs [reference.txt answer.txt]");
  }
  console.log(JSON.stringify(output, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
