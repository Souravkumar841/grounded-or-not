import { checkGrounding } from "./checker.mjs";
import { examples } from "./examples.mjs";

const form = document.querySelector("form");
const reference = document.querySelector("#reference");
const answer = document.querySelector("#answer");
const verdicts = document.querySelector("#verdicts");
const exampleButtons = document.querySelector(".examples");

function render() {
  const claims = checkGrounding(reference.value, answer.value);
  verdicts.replaceChildren();

  if (!claims.length) {
    verdicts.textContent = "Enter an answer with at least one claim.";
    return;
  }

  const list = document.createElement("ol");
  for (const { claim, verdict, evidence } of claims) {
    const item = document.createElement("li");
    const label = document.createElement("strong");
    label.className = verdict;
    label.textContent = verdict === "supported" ? "Supported" : "Unsupported";
    const claimText = document.createElement("p");
    claimText.textContent = claim;
    const evidenceText = document.createElement("p");
    evidenceText.textContent = evidence ? "Policy evidence: " + evidence : "No matching policy sentence.";
    item.append(label, claimText, evidenceText);
    list.append(item);
  }
  verdicts.append(list);
}

function load(example, selected) {
  reference.value = example.reference;
  answer.value = example.answer;
  for (const button of exampleButtons.children) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  render();
}

for (const example of examples) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = example.name;
  button.addEventListener("click", () => load(example, button));
  exampleButtons.append(button);
}
form.addEventListener("submit", event => {
  event.preventDefault();
  render();
});
form.addEventListener("input", () => {
  for (const button of exampleButtons.children) button.setAttribute("aria-pressed", "false");
  verdicts.textContent = "Check claims to see results for the edited text.";
});
load(examples[2], exampleButtons.children[2]);
