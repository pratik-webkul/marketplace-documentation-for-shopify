---
name: marketplace-docs
description: Create, rewrite or verify Webkul Multivendor Marketplace for Shopify guides and their VitePress sidebar entries in this repository. Use for merchant onboarding, seller workflows, feature documentation and documentation conventions.
---

# Marketplace Docs

Read the requested pages, related guides under `zenith/`, and relevant sidebar entries in `.vitepress/config.mjs`. Use `zenith/introduction/seller-urls.md` as a short guide example. Preserve existing routes, anchors and unrelated edits.

## Write for the person doing the task

- Write in plain English unless requested otherwise. Distinguish Shopify admin, marketplace admin, seller panel and public storefront. Use the reader’s language for conversation.
- Use generic store examples such as `demo-store` or `your-store` in prose, links, code and visuals. Never publish personal or merchant store URLs without explicit permission. Inspect screenshots before adding them to public assets. If they expose real store addresses, use a sanitized example instead.
- Reuse verified instructions and relevant existing screenshots with descriptive alt text. Check exact UI labels, prerequisites, restrictions and effects against the source. Flag missing or conflicting details. Never guess menu paths, fees, DNS records or product behavior.
- Explain the outcome, give actionable steps and show how to check the result. Include troubleshooting or worked examples where helpful. Link to deeper guides with relative Markdown paths.
- For new navigable guides, add a short task label to the appropriate sidebar group. Design A uses topic icons, sidebar search and an active highlight. Keep labels free of numbering. Add new section icons in .vitepress/theme/topics.css and check nested links in search.

## Avoid duplicate navigation

Compare proposed guides with existing sidebar destinations. If a full guide replaces another, carry over all unique instructions, warnings, examples, FAQs, relevant screenshots and support links before commenting out the duplicate sidebar entry in `.vitepress/config.mjs`. Comment out the whole group when it would be empty. Explain where the content moved and preserve the original file and working URL. Keep detailed references and multi-topic pages visible when a shorter guide links to them. Verify both the combined guide and the old route after building.

## Format every new documentation page

Start with YAML, replacing the example title and description with page-specific text. Quote YAML values when needed.

```yaml
---
title: Seller login and signup URLs
description: Find and test the links sellers use to register and sign in.
author: Chirag Tyagi
---
```

Use one descriptive H1. End with this exact block once, after all other content.

```md
### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
```

Preserve existing attribution on legacy pages unless asked to change it. From the repository root run `python3 .agents/skills/marketplace-docs/scripts/check_pages.py <new-page.md> ...` with explicit paths. Run `npm run docs:build`, verify local links and anchors in generated HTML, and check the diff. Report any unverified live behavior.

## Improve with the project

At the end of each documentation task, review explicit recurring preferences, corrections and verified workflow changes. When a durable convention changes, update the relevant paragraph here in the same task. Keep the checker and examples aligned, test the changed behavior and report what changed. Replace obsolete instructions. Keep one-off requests, private data, chat history and evolving product facts out of this skill. If there is no lasting change, leave the skill unchanged.
