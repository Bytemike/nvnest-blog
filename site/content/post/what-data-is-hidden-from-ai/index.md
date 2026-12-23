---
title: "What Client Data Does Nvnest Hide From AI?"
date: 2026-11-28T00:00:00Z
lastmod: 2026-12-24
description: "Learn how Nvnest tokenizes names, tax IDs, bank numbers and emails before AI reads a file, and how client workspaces are separated."
tags: ["bookkeeping", "document-workflow"]
categories: ["Document Workflow"]
draft: false
---

Before AI reads a client document, Nvnest replaces names, tax IDs, bank numbers and email addresses with tokens such as `supplier_18`. The file is also encrypted in transit and at rest, and each client has a separate encrypted workspace. These are specific data-handling mechanisms, not a claim that a document contains no sensitive information or that professional review is unnecessary.

## An illustrative client privacy question

Illustrative Malaysian scenario: a client sends an invoice that contains a supplier's name, tax identifier and bank details. Before using an AI-assisted document workflow, the bookkeeper wants to know what happens to those identifiers and how the file is kept associated with the right client.

## Understand the safeguards as separate steps

When assessing any document workflow, distinguish data handling, storage and review rather than treating “AI privacy” as one broad promise:

1. **Identify sensitive fields.** Consider names, tax IDs, bank numbers and email addresses in the document. These may appear in headers, footers or supporting pages as well as in the main fields.
2. **Ask what happens before AI processing.** Confirm whether identifiers are transformed before a model reads the file, and what the replacement looks like. For Nvnest, these values are tokenized, with examples such as `supplier_18`.
3. **Check file protection in transit and at rest.** Ask for the specific confirmed protections rather than assuming a general security label implies a particular certification or approval.
4. **Confirm how client files are separated.** A workflow for multiple clients should make the client association explicit and keep each client's documents in its own workspace.
5. **Keep review in the process.** Tokenization addresses specified identifiers before AI reads a file; a bookkeeper still needs to inspect source evidence and approve the document.
6. **Use the firm's own access and handling rules.** Follow applicable client agreements and internal policies for what may be submitted and who can review it.

| Question to ask | Confirmed Nvnest detail |
| :--- | :--- |
| Which identifiers are tokenized before AI reads a file? | Names, tax IDs, bank numbers and emails |
| What can a token look like? | For example, `supplier_18` |
| How are files protected in transit and at rest? | Files are encrypted in transit and at rest |
| How are clients separated? | Each client has a separate encrypted workspace |
| Does tokenization approve a document? | No; human review and approval remain part of the workflow |

For broader safeguards and review questions, read [how to assess AI use on client documents](https://nvnest.com/blog/post/safe-to-use-ai-on-client-documents/). [The auditable AI document workspace model](https://nvnest.com/blog/post/what-is-an-auditable-ai-document-workspace/) explains the document workflow, and [WhatsApp invoice collection](https://nvnest.com/blog/post/collect-client-invoices-through-whatsapp/) covers how client files enter it.

## Where Nvnest fits

Nvnest tokenizes names, tax IDs, bank numbers and emails before AI reads a document. A token can look like `supplier_18`. Files are encrypted in transit and at rest, and sender identification routes a document to the sender's separate encrypted client workspace.

These details describe specific steps in the workflow; they should not be expanded into an unsupported claim about certification, compliance approval or perfect privacy. After extraction, a person checks and approves the document. If an invoice field is unclear or conflicting, it remains out of export until human review resolves it.

## Frequently Asked Questions

### Does tokenization mean the original document has no personal or business data?

No. The source document still contains the information it was sent with. Nvnest replaces specified identifiers with tokens before AI reads the file; the tokenization step should not be described as removing all sensitive content.

### Are client documents kept in one shared workspace?

No. Nvnest files them into a separate encrypted workspace per client.

## About Nvnest

Nvnest is an auditable AI document workspace for bookkeeping & accounting firms. Clients send documents via WhatsApp, Nvnest files and extracts them with masked data and source citations, a human approves everything, and approved documents export as one CSV per client.

[See how Nvnest works →](https://nvnest.com/)
