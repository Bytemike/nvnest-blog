---
title: "How Do Bookkeepers Handle Mismatched Invoice Fields?"
date: 2026-11-28T00:00:00Z
lastmod: 2026-12-24
description: "Distinguish conflicting dates and unclear fields, resolve invoice, PO and quantity mismatches, and record each decision."
tags: ["bookkeeping", "document-workflow"]
categories: ["Document Workflow"]
draft: false
---

When invoice fields conflict with each other, or an invoice disagrees with its purchase order or delivery note, bookkeepers should identify what each label means, compare the candidate values against the original documents, and record why one value was selected. If the source does not resolve the conflict, leave the field pending and request clarification. Nvnest flags uncertain fields for human review and keeps them out of export until approval.

## An illustrative invoice review

Illustrative Malaysian scenario: an invoice received near month-end shows one date beside the supplier's heading, another beside “due date,” and a faint handwritten date near the bottom. A bookkeeper should not treat the nearest or clearest date as correct without checking its label and context.

## A repeatable method for unclear fields

Use the same decision sequence whether checking a paper scan, a PDF or an extracted value:

1. **Name the field in question.** Write down whether the uncertainty concerns the invoice date, due date, delivery date, amount, supplier name or another field. Avoid a vague note such as “invoice unclear.”
2. **Open the full source.** Check the original page and nearby labels, not just a cropped field or a transcribed value. Confirm that the page is complete and belongs to the relevant invoice.
3. **Separate distinct meanings.** Two dates may refer to different events. Do not choose between them until you have identified the label and the question the workflow needs answered.
4. **Check the characters.** For an unclear amount or date, compare digits, punctuation and decimal placement with the source. If the image does not support a confident reading, do not repair it from expectation.
5. **Record the candidates and evidence.** Note the alternatives, the source location and what remains uncertain. This gives another reviewer enough context to continue the check.
6. **Ask for clarification when needed.** Request a clearer copy or a specific explanation from the client. Keep the item pending while waiting rather than silently selecting a plausible value.
7. **Record the resolution.** When a person approves or corrects the field, retain the decision and the relevant correction details under the firm's review procedure.

| Situation | Reviewer action | Status until resolved |
| :--- | :--- | :--- |
| Two clearly labelled dates | Identify each date's meaning and apply the firm's documented process | Pending if the required date is not clear |
| One faint or partially hidden date | Check the original at full page; request a clearer copy if needed | Needs clarification |
| Amount differs from another visible total | Check labels such as subtotal and total in context | Hold until a person resolves it |
| Field is missing from the source | Do not infer it from another document without an approved procedure | Request information or leave pending |
| Invoice quantity or price differs from the purchase order or delivery note | Compare the authorized order, the received-quantity record and the billed amount; follow the firm's approval process | Hold pending until the discrepancy is resolved |

The guide to [click-to-source references for verifying invoice data](https://nvnest.com/blog/post/what-is-click-to-source/) describes how a reviewer can trace a value to its source. If the uncertain field is a total, follow the [steps for correcting an incorrect invoice total](https://nvnest.com/blog/post/correct-an-incorrect-invoice-total/). For a broader review approach, read [what makes a document workspace auditable](https://nvnest.com/blog/post/what-is-an-auditable-ai-document-workspace/).

## When the invoice does not match the purchase order or delivery note

A mismatch between an invoice and its purchase order (PO) or delivery note is a different problem from an unclear field: the values are readable, but they disagree. Common cases are a unit price that differs from the PO, a billed quantity that differs from what was recorded as received, an extra delivery or service charge that was not authorized, and supplier details that differ across the documents.

Work the mismatch against the documents, not from memory:

1. **Gather the three documents.** The authorized order (the PO), the received-quantity record (the goods received note or delivery note) and the invoice. A mismatch can only be resolved by comparing all three.
2. **Categorize the discrepancy.** Price (the invoice unit price differs from the PO), quantity (the billed amount differs from the received record), unauthorized charges, or identity (the documents belong to different transactions). The category decides who to ask and what evidence matters.
3. **Decide the action for the category.** A price variance may need a revised invoice or an approved amendment before payment. A quantity variance is resolved against the received quantity, and the supplier may need to issue a credit note for the balance. Follow the firm's own approval steps in each case.
4. **Record the mismatch and its resolution.** Note the documents compared, the values that disagreed, the action taken and who decided it. A mismatch quietly "fixed" without a record is indistinguishable from an error later.
5. **Keep the value pending while it is open.** A mismatched amount should not move into the ledger workflow until a person resolves and approves it.

Nvnest does not perform purchase-order or goods-receipt matching; the comparison is the reviewer's work. What it keeps is the evidence trail: extracted values linked to their source, flagged fields, corrections that preserve old and new values, and approvals with actor and timestamp.

## Where Nvnest fits

For invoices, Nvnest links extracted values to their exact page and position on the source document. Low-confidence or conflicting fields are marked “needs your eyes” with candidate values and source locations. A person can inspect the source, approve or correct the field, or leave it unresolved; the field stays out of export until human approval.

The source reference helps the reviewer find evidence, but it is not itself a decision. Nvnest's review loop keeps the human responsible for resolving ambiguity before an approved document is included in the client CSV.

## Frequently Asked Questions

### Should a bookkeeper pick the date that appears most often?

Not automatically. First identify what each date label means and follow the firm's process for the field in question. If the source does not resolve the issue, ask for clarification rather than using frequency as proof.

### Can an unclear value be included while it is being checked?

Keep it pending until a person resolves and approves it. An uncertain value should not be treated as final simply because it appears in an extraction or working spreadsheet.

### What should a bookkeeper do when an invoice does not match the purchase order?

Compare the PO, the received-quantity record and the invoice, categorize the discrepancy, and follow the firm's approval process. Keep the mismatched amount pending until a person resolves it, and record what was compared and decided.

## About Nvnest

Nvnest is an auditable AI document workspace for bookkeeping & accounting firms. Clients send documents via WhatsApp, Nvnest files and extracts them with masked data and source citations, a human approves everything, and approved documents export as one CSV per client.

[See how Nvnest works →](https://nvnest.com/)
