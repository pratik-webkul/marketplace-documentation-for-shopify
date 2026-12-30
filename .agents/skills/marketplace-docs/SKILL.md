---
name: marketplace-docs
description: Create, rewrite or verify Webkul Multivendor Marketplace for Shopify guides and their VitePress sidebar entries in this repository. Use for merchant onboarding, seller workflows, featured apps, Help Center UI, search, clickable feature bubbles and video guides.
---

# Marketplace Docs

Read the requested pages, related guides under `zenith/`, and relevant sidebar entries in `.vitepress/config.mjs`. Use `zenith/introduction/seller-urls.md` as a short guide example. Preserve existing routes, anchors and unrelated edits.

## Write for the person doing the task

- Write in plain English unless requested otherwise. Distinguish Shopify admin, marketplace admin, seller panel and public storefront. Use the reader’s language for conversation.
- Use generic store examples such as `demo-store` or `your-store` in prose, links, code and visuals. Never publish personal or merchant store URLs without explicit permission. Inspect screenshots before adding them to public assets. If they expose real store addresses, use a sanitized example instead.
- Reuse verified instructions and relevant existing screenshots with descriptive alt text. Check exact UI labels, prerequisites, restrictions and effects against the source. Flag missing or conflicting details. Never guess menu paths, fees, DNS records or product behavior.
- Explain the outcome, give actionable steps and show how to check the result. Include troubleshooting or worked examples where helpful. Link to deeper guides with relative Markdown paths.
- For new or renamed sidebar entries, follow Getting Started. Use a short label that tells readers what they can do or learn. Keep recognizable feature names and distinguish related guides by purpose, such as “Split payments with Stripe Connect” and “Automate payouts with Stripe Transfer”. Design A uses topic icons, sidebar search and an active highlight. Keep labels free of numbering. Add new section icons in .vitepress/theme/topics.css and check nested links in search.

## Keep the Help Center in sync

Apply these steps in the same task as the content change, without waiting for a separate UI request. Review added, renamed, moved and removed guides, featured apps and supplied videos. Keep unrelated homepage content intact. Paths below are relative to `.vitepress/theme/` unless stated otherwise.

### Guides, navigation and search

- Register each new navigable guide once in the correct group in `.vitepress/config.mjs`. `topics.js` derives cards, counts, breadcrumbs and nested menu results from that sidebar. For a new top-level topic, add its icon and short description to `details` and define any new icon in `topics.css`. Verify the card, sidebar selection, nested search result and destination. Check the curated Popular and Admin/Seller shortcuts in `GuideHome.vue` when their targets change.
- Put each new featured app in the appropriate subgroup of **Featured app**. Its first subgroup supplies the category in `GuideHome.vue`. Keep the overview in All categories. Payments uses **Payment Flow**. Avoid duplicating payment guides or creating a second Payments filter. For a new group, verify its display label is distinct after normalization. Test All categories, selection, the filtered guide link, URL reload and browser Back.
- Keep one visible search control in the top bar. On the homepage, retain Search menu and hide the adjacent duplicate search button only where the menu input is visible. Preserve the VitePress search trigger for Search all guides, Ctrl/Cmd+K, mobile and guide pages. Keep the sidebar and category filters functional. Preserve the subtle rounded Book a Demo highlight in light and dark themes. If its destination changes, update the matching selector in `style.css`.

### Clickable feature bubbles

- For every new featured app with a published local guide, add one matching bubble to `bubbleLanes` in `GuideHome.vue`. This list is maintained separately from the sidebar. Check for an existing destination before adding. Rename or repoint its entry when the guide changes. Use a short, recognizable text label and the exact case-sensitive path relative to `zenith/`, without a leading slash or Markdown extension. For example, `['Store pickup', 'featured-app/shipping/store-pickup']`. Skip overview pages and duplicate aliases. Ordinary guides belong in the topic directory.
- Keep text-only Liquid Glass bubbles within the homepage Help Center hero. Keep the directory, selected topics and article pages free of bubbles. Use the existing button and router handler so drifting bubbles do not prefetch all guide bundles. Preserve keyboard activation, hover and focus pause, reduced motion and offscreen pause.
- Choose a lane with room for the label. The first two lanes also appear on small screens. Check the animation delay divisor and desktop/mobile keyframes in `home.css` before increasing a lane's length. The original timing assumes six entries per lane. For a longer lane, derive timing from its actual count and keep the interval between bubbles and the visible part of each cycle consistent. Check a full rotation for collisions and unreachable entries. Preserve existing apps.
- Keep single words on one line and wrap multi-word labels only at spaces. Fit the complete text inside the circle with padding. Adjust size or wording without clipping or truncating. Check long labels such as Commission and Crowdfunding at desktop and mobile widths and increased zoom. Click through to the intended guide.

### Video guides

- When a new marketplace tutorial is supplied or verified during a guide update, include it in the Video guides carousel in `VideoGuides.vue`. Extract the YouTube ID from the verified watch, share or embed URL. Check for the same ID and topic first. Add a single `[id, title, description]` entry in a relevant position, using a short action title and a one-sentence outcome. Update a superseded tutorial in place when confirmed. Never invent a video ID or assume a new guide has a video.
- Link the tutorial from the relevant guide where useful, before its final demo block. Keep the thumbnail and privacy-enhanced embed derived from the ID. Retain lazy loading, one active player, navigation controls, rotation pause and the Watch on YouTube fallback. Test the new slide, previous/next wraparound, indicator, count, external link and mobile layout. Report any unverified playback.

### Check the change before handoff

Run the guide checks below and `git diff --check`. Verify the affected local routes in the production build. For UI changes, test desktop and mobile navigation, keyboard access and the changed controls. Check for broken requests and browser errors. When changing animation, media or loading behavior, compare initial requests and compressed page assets with the previous build. Avoid new eager embeds, large assets or background downloads. Report which guide, category, bubble or video was added and any remaining verification gaps.

## Work the way the author expects

- Requests usually arrive in Hinglish. Reply in Hinglish and keep the guides in English.
- When the author asks only whether something is possible, or asks to see it first, answer without editing. For a multi-page rewrite they asked to review file by file, confirm before each file.
- Add content to the existing guide as an indexed H2 with a stable `{#anchor}` unless a new page is requested. A separate topic gets its own sidebar group, not a place inside Configuration.
- Leave out drafting notes, screenshot-viewing instructions and other text the reader does not need.
- Put must-not-miss conditions in a `::: warning IMPORTANT` block.

## Screenshots

- Highlight the controls used in each step with a red box. Hide account names, store URLs, app IDs, client IDs, keys, secrets and QR codes, keeping enough of the page to show where to click. Prefer WebP and save under `public/image/<topic>/`.

## Key rotation and IP access

- A rotation section covers creating the new credential, giving it the same permissions as the old one, updating the seller panel, testing, then retiring the old one. Check the provider's official docs for how long an old secret stays valid.
- Add the IP allowlisting step only where the marketplace connects into the reader’s own server or a provider offers an IP setting, such as PrestaShop and WooCommerce. Leave it out where neither applies, such as the Amazon connector. Link to `zenith/whitelisted-IPs/whitelisted-IPs.md`, the source of truth for the list. When the list changes, search `zenith/` for copies and update them all.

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

## Push changes on request

When the user asks to push this repository, run these commands in order from the repository root. Stage all changes with `git add .` as requested. Preserve local edits and stop on errors or merge conflicts before continuing.

```bash
git checkout pratik-local
git pull origin pratik-local

git checkout chirag
git merge pratik-local

git add .
git commit -m "new changes"
git push
```
