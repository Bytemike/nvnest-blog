---
title: "What Is Click-to-Source in AI Document Extraction?"
date: 2026-11-28T00:00:00Z
lastmod: 2026-12-24
description: "Click-to-source connects an extracted value to its location in the original document so a bookkeeper can verify the field before approval."
tags: ["click-to-source", "source-linked-extraction", "invoice-data-verification", "bookkeeping"]
categories: ["Document Workflow"]
draft: false
---

Click-to-source is a way to connect an extracted value to the place it came from in the original document. Instead of checking a total or date in isolation, a reviewer opens its source location, compares the field with the document, and approves or corrects it. It makes review more direct, but the citation does not prove that the extracted value is correct. Nvnest links extracted fields to their source.

## An illustrative review question

An illustrative situation: an invoice summary shows RM2,406.80, but the bookkeeper wants to confirm the amount before it is used. The source page has a subtotal and total close together, and the reviewer needs to know which figure the extraction selected.

This is an illustrative scenario, not a case study. Source-linked extraction is useful because it gives the reviewer a starting location on the source instead of asking them to search the full document from scratch.

## An ordinary document-review method

You can apply a source-checking method without AI or click-to-source software:

1. **Keep the original document.** Use the complete invoice or other source, not only a transcribed value or cropped image.
2. **Record a source reference beside the working field.** Note the file name and page, and add a short description such as “total near bottom right.”
3. **Open that page and inspect the field in context.** Check the label and nearby values so a subtotal or amount due is not mistaken for the total.
4. **Compare the characters carefully.** Check decimal placement, number formatting and any visible ambiguity against the source.
5. **Mark the result.** Record whether the field was confirmed, corrected or left pending. If corrected, preserve the old value, new value, reason, reviewer and date.
6. **Keep unresolved information out of the next step.** Request a clearer source or clarification rather than filling in a guess.

This manual approach creates a basic source reference. It may take more searching as the number of documents grows, but it teaches the core control: a reviewer checks the original evidence before approving a value.

## How source-linked extraction works

In AI document extraction, the software produces a candidate field, such as an invoice date or total. A click-to-source reference connects that candidate to a page and position on the original document. The reviewer can select the field and inspect the relevant source area, then decide whether to approve or correct the value.

This changes the verification task from “Does this output look plausible?” to “Does this exact field match the source?” It can also expose cases where the correct value was read but assigned to the wrong label. The human reviewer still makes the decision: a source link is evidence for checking, not an approval or guarantee.

For a fuller overview of traceability, see [what an auditable AI document workspace is](https://nvnest.com/blog/post/what-is-an-auditable-ai-document-workspace/). For corrections that follow the review, read [how a bookkeeper should correct an invoice total](https://nvnest.com/blog/post/correct-an-incorrect-invoice-total/).

## What a reviewer should check

When verifying an extracted invoice field, the reviewer can ask:

- Does the highlighted location contain the value shown in the extracted field?
- Is this the right label, such as invoice date rather than due date, or total rather than subtotal?
- Is any digit, decimal point or character unclear in the source?
- Does the value conflict with another relevant field on the same document?
- If the value is changed, will the previous value and reason remain in the correction record?

If the source is unclear or two values could plausibly apply, keep the field pending and follow the firm's clarification process. A reviewer should not use the convenience of a link to skip judgment.

## Where Nvnest fits

Nvnest links each extracted invoice field to its exact page and position on the source document, with the raw source text retained. A reviewer can open the citation, compare the field with the original and approve or correct it. When a value is unclear or conflicting, Nvnest marks it “needs your eyes” and holds it out of export until a person resolves it.

Corrections retain both the earlier and new value, and Nvnest records corrections and approvals in read-only history with actor and timestamp. Approved documents can be filed into client folders and exported as one clean CSV per client. This connects extraction to review; it does not replace the bookkeeper's decision. For the broader context, read [what an auditable AI document workspace is](https://nvnest.com/blog/post/what-is-an-auditable-ai-document-workspace/).

## Frequently Asked Questions

### Does click-to-source prove that extracted data is correct?

No. It shows where a value came from so a person can compare it with the source. The reviewer still needs to confirm the field and approve or correct it.

### What does source-linked extraction point to?

It points from an extracted field to its location on the original document, such as a page and position. This helps the reviewer inspect the relevant evidence in context.

### What should happen if the source is unclear?

Leave the value pending, request clarification or a clearer copy, and record the eventual decision. Do not treat an uncertain value as confirmed merely because it has a source reference.

## About Nvnest

Nvnest is an auditable AI document workspace for bookkeeping & accounting firms. Clients send documents via WhatsApp, Nvnest files and extracts them with masked data and source citations, a human approves everything, and approved documents export as one CSV per client.

[See how Nvnest works →](https://nvnest.com/)
