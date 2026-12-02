# Grounded or Not

A dependency-free checker for AI support answers. Give it a reference policy and an answer. It returns a verdict and, where available, the matching policy sentence for each claim.

Try the [public browser demo](https://grounded-or-not-checker.soundferry4.chatgpt.site).

## Run it

Use Node.js 20 or newer. Run all three built-in examples with one command.

```sh
node check.mjs
```

Check your own UTF-8 text files or run both tests.

```sh
node check.mjs policy.txt answer.txt
node --test --test-reporter=tap checker.test.mjs
```

The browser demo and CLI share the same `checkGrounding(reference, answer)` function in `dist/checker.mjs`. The three examples in `dist/examples.mjs` cover an answer with full support, an answer with no matching claims, and an answer with both verdicts.

## How it works

The checker treats each sentence or list line as a claim. It uses an English sentence segmenter, then normalizes case, whitespace, Unicode composition, curly apostrophes, and sentence-ending punctuation. Each answer claim is looked up in the normalized reference. A match returns `supported` with the original policy wording. An unmatched claim returns `unsupported` with null evidence.

## Limitations and next change

Sentence matching misses valid paraphrases and evidence spread across multiple sentences. A sentence containing two assertions gets a single verdict. Headings, questions, and greetings can also be treated as claims. For example, “You have 21 days to return a sealed tea tin” comes back unsupported even though the sample policy conveys the same rule. The checker evaluates claims present in the answer, and required facts that were omitted are outside its scope.

I would add paraphrase matching and evaluate it on paired examples that swap a quantity, condition, or negation. That would show whether it can recognize more valid claims while keeping those changed facts unsupported.
