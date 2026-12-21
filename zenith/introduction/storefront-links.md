---
title: Add seller listings, profiles and links to your storefront
description: Help customers browse sellers and visit their profiles, then add seller signup and login links to your Shopify menus.
author: Chirag Tyagi
---

# Add seller listings, profiles and links to your storefront

Customers can browse all shops through your **seller listing page** and open a **seller profile** to see one shop’s products, description, policies and reviews. Sellers use separate links to register or sign in.

| Storefront link | Who uses it | Where it goes |
| --- | --- | --- |
| [Our sellers](#add-the-directory-to-your-menu) | Customers browsing shops | Seller directory |
| [Seller name on a product](#link-a-product-to-its-seller) | Customers interested in one shop | Individual seller profile |
| [Sell with us](#add-sell-with-us-to-the-main-menu) | New applicants | Signup form or recruitment page |
| [Seller login](#add-seller-login-to-the-footer) | Existing sellers | Seller login page |

## How seller profiles work

The marketplace automatically creates a profile for each registered seller. You don’t need to create a Shopify page for every shop. By default, the seller’s name becomes the profile handle. For example, **Demo Shop** becomes `demo-shop`. You can [change a seller’s handle](../configuration/seller-configuration#update-seller-handle) later.

## Choose what customers see

1. In the marketplace admin, go to **Sellers → Seller Profile Page Settings**.
2. Choose a profile theme and decide which sections to show. For example, display the seller’s description above their products and reviews below.
3. Under **Display on seller listing page**, choose the shop logo or the seller’s profile image. Save your changes.

![Choose the image displayed in the seller directory](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/07/sp1.webp)

Missing a logo? Open **Sellers → Seller Listing**, find the seller and choose **Edit** from the action menu. Upload the shop logo and save. Sellers can also add their own banner under **Profile → My Account** in the seller panel.

## Set up the seller listing page

In **Shopify admin → Online Store → Pages**, check whether you already have a seller listing page. If you do, preview it and copy its public URL. You should see a list of shops. Select a shop to check that its profile opens.

If you already have the public seller listing URL, you can [link it directly from your menu](#add-the-directory-to-your-menu). To introduce your sellers on a separate Shopify page first, follow these steps.

1. In **Online Store → Pages**, select **Add page**.
2. Enter a title such as **Meet our sellers** and write a short introduction.
3. In the content editor, select text such as **Browse all sellers**, insert a link and paste the public seller listing URL.
4. Save the page, make it visible and preview it. Click **Browse all sellers** to confirm it opens the directory.

This creates a page that links to the directory. If you can’t find the directory URL, [contact Webkul support](mailto:support@webkul.com?subject=Seller%20listing%20URL) with your Shopify store domain. The seller login URL opens the seller portal, so it won’t show customers a list of shops.

## Add the directory to your menu

1. In Shopify admin, go to **Content → Menus** and select the main menu used by your theme.
2. Select **Add menu item** and enter `Our sellers` in **Label**.
3. In **Link**, paste the public directory URL or select the introduction page under **Pages**.
4. Confirm the item and select **Save menu**. Open **Our sellers** on your storefront and check that you can reach a seller’s profile.

To feature a single shop, open its profile from the directory and use that public URL for a separate menu item.

## Link a product to its seller

1. Open a product from a seller who already has a public profile. If clicking the seller’s name opens the right profile, skip the code changes.
2. Find the seller profile link code in the app’s configuration instructions. Duplicate your Shopify theme before editing it.
3. In the duplicate theme, insert the supplied code where the seller name should appear in the product template. For older themes this may be `product.liquid`. If your theme uses JSON templates, locate the Liquid section that renders product details. Keep Liquid code out of JSON files.
4. Preview a seller’s product and click the seller name. Check that the directory and product link open the same profile before publishing the theme.

### Optional profile picture link

To let customers open a profile by clicking the seller’s picture, place this snippet in `product.liquid` where the picture should appear. Preview the link before publishing.

```liquid
<div class="wk_seller_detail_logo" data-productid="{{ product.id }}"></div>
```

See [seller profile settings and theme examples](../seller/seller-profile-page-settings). If you can’t locate the directory or template, [send Webkul your store URL and theme name](mailto:support@webkul.com).

## Add Sell with us to the main menu

1. [Set up reCAPTCHA](./recaptcha) and copy your [signup URL](./seller-urls#get-the-signup-link).
2. In **Shopify admin**, open **Content → Menus**. Choose the menu your storefront header uses.
3. Select **Add menu item**. In **Label**, enter `Sell with us`.
4. Paste the complete signup URL, including `https://`, into **Link**. If you created a [recruitment page](./seller-design#build-a-sell-with-us-page) in Shopify, select it under **Pages** instead.
5. Confirm the item and select **Save menu**.

## Add Seller login to the footer

For an invite-only marketplace, skip the signup link and add only [Seller login](./seller-urls#find-the-login-page). Open the menu your footer uses. Add a menu item labeled `Seller login`, paste the login URL and save the menu. Use a separate label for customer accounts so sellers can tell which login to use.

## Check the live store

Open your storefront in a private window. Test the directory and seller links in both the desktop navigation and the mobile menu.

- **The link is missing.** Check which menu the theme uses for the header or footer. See [Shopify’s menu instructions](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-store/).
- **Sell with us opens the login form.** Select **Join Now**. If the form shares the login address, include that instruction on your recruitment page.
- **The link opens an admin dashboard.** Replace it with the public address you copied while signed out.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
