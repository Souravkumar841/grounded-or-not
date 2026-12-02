const reference = "Unopened tea tins can be returned within 21 days. A receipt is required for every return. Refunds go to the original payment method.";

export const examples = [
  {
    name: "Supported",
    reference,
    answer: "Unopened tea tins can be returned within 21 days. A receipt is required for every return.",
    expected: ["supported", "supported"]
  },
  {
    name: "Unsupported",
    reference,
    answer: "Opened tea tins can be returned within 21 days. Refunds go to a store gift card.",
    expected: ["unsupported", "unsupported"]
  },
  {
    name: "Mixed",
    reference,
    answer: "Refunds go to the original payment method. Return postage is reimbursed.",
    expected: ["supported", "unsupported"]
  }
];
