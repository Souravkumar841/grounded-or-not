import assert from "node:assert/strict";
import test from "node:test";
import { checkGrounding } from "./dist/checker.mjs";
import { examples } from "./dist/examples.mjs";

test("the three examples give the expected claim verdicts and evidence", () => {
  for (const { name, reference, answer, expected } of examples) {
    const results = checkGrounding(reference, answer);
    assert.deepEqual(results.map(result => result.verdict), expected, name);
    for (const result of results) {
      assert.equal(result.evidence, result.verdict === "supported" ? result.claim : null, name);
    }
  }
});

test("normalizes formatting while preserving quantities and negation", () => {
  const reference = "Returns take 3.5 days. Opened tins are not eligible.";
  const answer = "- RETURNS  TAKE 3.5 DAYS!\n- Returns take 35 days.\n- Opened tins are eligible.";
  assert.deepEqual(checkGrounding(reference, answer), [
    { claim: "RETURNS  TAKE 3.5 DAYS!", verdict: "supported", evidence: "Returns take 3.5 days." },
    { claim: "Returns take 35 days.", verdict: "unsupported", evidence: null },
    { claim: "Opened tins are eligible.", verdict: "unsupported", evidence: null }
  ]);
});
