---
title: "How Should a Bookkeeper Correct an Invoice Total?"
date: 2026-11-28T00:00:00Z
lastmod: 2026-12-24
description: "A source-first correction workflow: check line items and totals against the original, record old and new values, keep a review history."
tags: ["invoice-correction-workflow", "audit-trail", "document-verification", "bookkeeping"]
categories: ["Document Workflow"]
draft: false
---

A bookkeeper should correct an incorrect invoice total by reopening the original source, confirming the intended field and amount, and recording the reason for the change. Preserve the previous value rather than silently overwriting it, then have a person approve it. Nvnest keeps both values in a read-only history. A clear record of who changed a figure, when and why makes later questions easier to resolve.

## An illustrative correction

An illustrative example: an invoice shows RM1,480.00, but the extracted field in a working sheet reads RM1,840.00. The digits are easy to transpose. Before changing the figure, the bookkeeper checks the exact total field on the invoice and confirms that the value was not confused with another amount on the page.

This is an illustrative scenario, not a case study. The key control is to correct against the source and retain enough history to explain the change.

## A source-first invoice correction workflow

The following method works with a spreadsheet or a document management process; it does not depend on a particular product.

1. **Pause downstream use.** Mark the field as under review so the questioned total is not treated as confirmed while you investigate.
2. **Open the original invoice.** Use the complete source document, not a cropped image or a value copied into another sheet.
3. **Locate the field in context.** Check that the number is the invoice total, not a subtotal, amount due or line-item amount. Compare the printed value and nearby labels.
4. **Check the supporting calculation where relevant.** Review the amounts shown on the source and follow your firm's policy for resolving a mismatch. Do not infer a missing amount or tax treatment that is not clear from the document.
5. **Record the correction.** Keep the old value, new value, source reference, reason, reviewer and date in a correction log. If you cannot establish the intended value, leave it pending and request clarification.
6. **Get the required review.** An authorized person should confirm the source and correction before the updated value is used in the next stage.
7. **Keep the source and decision together.** Retain the original invoice and make the correction record easy to find from the working file.

A simple log can include the client, document name, field, previous value, corrected value, reason, source page or location, person making the change, approver and timestamp. Follow your firm's own access and retention practices when keeping these records.

## Checking line items before correcting a total

Before treating a total as wrong, check the line items it is built from. A line item normally carries a description, a quantity, a unit price and a line amount; the line amounts should add up to the printed subtotal, and the subtotal plus tax should equal the printed total.

1. **Read each line as printed.** Confirm the description, quantity, unit price and amount for every line, and note where each line sits on the page.
2. **Check the arithmetic in the direction of the document.** Add the line amounts and compare the sum with the printed subtotal; then check the labelled subtotal, tax and total relationship. Do not recalculate a total from expected values.
3. **Treat a disagreeing line as its own review item.** A mistyped quantity or an unexpected freight line is often the real source of a "wrong" total. Correcting the total without resolving the line leaves the error in place.
4. **Keep the extraction beside the source.** When line items are extracted into a working sheet, each value should stay linked to its position on the original page, so a reviewer can check the reading as well as the arithmetic.

If the line amounts disagree with the printed subtotal, the invoice itself may be internally inconsistent; the next section covers that case.

## When the source itself may be wrong

Sometimes the extracted amount differs from the invoice; in other cases, the invoice total itself conflicts with other amounts or is difficult to read. These are different problems. First determine what the source actually states. If the source is unclear or internally inconsistent, ask for clarification or follow the firm's exception process rather than editing the source value to make it fit an expectation.

For a field that can be checked against a visual source reference, see [how click-to-source traceability helps bookkeepers verify invoice data](https://nvnest.com/blog/post/what-is-click-to-source/). If the issue is a mismatch between dates or other unclear fields, read [how bookkeepers handle mismatched invoice fields](https://nvnest.com/blog/post/conflicting-dates-and-unclear-fields/).

## What a correction audit trail should answer

After a correction, a colleague should be able to establish:

- Which document and field were changed?
- What was the previous value, and what replaced it?
- Where on the source was the new value checked?
- Who made and approved the change, and when?
- Was the uncertainty or reason for the correction recorded?

If the workflow cannot answer these questions, the team may have the corrected amount but not a reliable account of how it got there. Avoid editing a shared spreadsheet in a way that removes the only record of the original entry.

## Where Nvnest fits

Nvnest links extracted invoice fields to their exact page and position on the source, so a reviewer can inspect the total in context. Uncertain or conflicting values are marked “needs your eyes” and held out of export until a person approves or corrects them. When a correction is made, Nvnest preserves both the previous and new value in read-only history with the actor and timestamp.

The source document remains available in the client workspace, and approved documents can be exported as one clean CSV per client for the firm's accounting software. These controls support a reviewable correction workflow; they do not decide whether an invoice is valid or replace the bookkeeper's judgment. To understand the broader document process, see [what an auditable AI document workspace is](https://nvnest.com/blog/post/what-is-an-auditable-ai-document-workspace/).

## Frequently Asked Questions

### Should a bookkeeper overwrite an incorrect total?

Do not silently overwrite the only recorded value. Verify the source, keep the previous and corrected values, and document who made and reviewed the change according to the firm's process.

### What if the invoice total is hard to read?

Keep the field pending and request a clearer source or clarification. A bookkeeper should not guess at an amount and treat it as verified.

### What should a correction log include?

At minimum, record the document and field, old and new values, reason, source reference, person responsible and date. Include the reviewer or approver if your firm's process requires one.

### How can a bookkeeper check a total against its line items?

Add the line amounts and compare the sum with the printed subtotal, then check the labelled subtotal, tax and total relationship. Keep any disagreeing line item pending until a person resolves it.

## About Nvnest

Nvnest is an auditable AI document workspace for bookkeeping & accounting firms. Clients send documents via WhatsApp, Nvnest files and extracts them with masked data and source citations, a human approves everything, and approved documents export as one CSV per client.

[See how Nvnest works →](https://nvnest.com/)
