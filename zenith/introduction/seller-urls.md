---
title: Find your seller login and signup URLs
description: Find the seller login and signup links and check why Join Now might be missing.
author: Chirag Tyagi
---

# Find your seller login and signup URLs

Returning sellers use **Seller login** to access their dashboard. New sellers use **Join Now** to apply. Start by opening your marketplace’s seller login page.

## Find your seller login and signup URL {#find-the-login-page}

1. In the **Multivendor Marketplace Admin Panel**, open **Configuration → Instructions For Marketplace**.
2. Under **Public URL**, find **Your Public URL for Your Sellers**.
3. Copy the full address from that field in your own panel. The screenshot below shows a demo store.
4. Open the link in a private browser window to check the seller login page. Share it with existing sellers to sign in and with new sellers to register through **Join Now**.

::: warning Choose the seller URL
**Admin Public URL** is for administrators and staff. Share only **Your Public URL for Your Sellers** with sellers.
:::

![Instructions For Marketplace showing the seller URL, Admin Public URL and Join as Seller code for a demo store](/image/demo-store-seller-url.png)

To use your own domain for this link, see [Connect a custom seller domain](./custom-domains).

## Get the signup link

1. On the login page, select **Join Now**.
2. When the registration form appears, copy the address and save it as **Sell with us**.
3. Open the copied link in another private window. If it opens the login page, use the same link for both audiences and tell applicants to select **Join Now**.

![Seller login page and registration form](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/sellerlogsign.webp)

## Add the seller login and signup link to your storefront

1. In the marketplace admin, go to **Configuration → Instructions For Marketplace**.
2. Scroll down to **Join as Seller**, just below **Public URL**.
3. Copy the entire HTML snippet from your own store. It will look like this example.

   ```html
   <a href="https://demo-store.sp-seller.webkul.com">Join as Seller</a>
   ```

4. In **Shopify admin**, open **Online Store → Themes**.
5. Open the theme’s **Actions** menu (**…**) and select **Edit code**.
6. Open the Liquid file for the area where you want the link to appear, such as the header or footer.
7. Paste the snippet where you want the link and select **Save**.
8. Preview the storefront and click **Join as Seller**. Check that it opens your seller login page and that **Join Now** appears if registration is open.

::: tip Customize the link text
Replace `Join as Seller` between the opening and closing tags with `Sell with us`, `Become a Seller` or `Seller Login`. Keep the address inside `href` unchanged.
:::

Prefer to use a Shopify menu? [Add seller links to your header or footer without editing code](./storefront-links).

## If Join Now is missing

Open **Configuration → Seller Configuration** in the marketplace admin. When **Restrict Seller Signup** is enabled, the login page hides **Join Now**.

- **Open registration** — Turn off the restriction, save and reload the login page. [Set up reCAPTCHA](./recaptcha) before sharing the signup link.
- **Invite only** — Leave the restriction enabled, create seller accounts from the admin and share only the login link.

See the [restricted login page example](../configuration/seller-configuration#restrict-seller-signup) or [add your links to Shopify](./storefront-links).

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
