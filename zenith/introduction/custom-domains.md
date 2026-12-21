---
title: White-label seller and API documentation URLs
description: Connect a branded domain for seller login and signup, and learn how API documentation is white-labelled automatically.
author: Chirag Tyagi
---

# White-label seller and API documentation URLs

White labelling lets sellers recognize your marketplace when they sign in, register or open your API documentation. You can connect your own domain for seller login and signup. API documentation is white-labelled automatically when you enable the **Multi-vendor API** feature app.

## Choose your address

| What sellers open | Example address | How it works |
| --- | --- | --- |
| Default seller portal | `demo-store.sp-seller.webkul.com` | You can change the prefix once during onboarding. |
| Branded login page | `seller.example.com` | Connect a subdomain and ask Webkul to activate it. |
| Branded signup form | `seller.example.com` | New sellers open the same portal and select **Join Now**. |
| API documentation | `docs.example.com` | This is an illustrative address. Check the documentation link in the app for your actual URL. |

If you only need API branding, [skip to the API setup](#request-a-branded-api-documentation-url).

## Connect login and signup

First, [find your current seller URL](./seller-urls). Choose a subdomain for your seller portal. For example, if you own `example.com`, entering `seller` as the DNS record name gives you `seller.example.com`. You can also use `vendor` or `marketplace`.

Create **one CNAME record** where you manage your domain’s DNS. Follow the instructions for your provider below.

### Shopify and other DNS providers

1. If Shopify manages your DNS, open **Shopify admin → Settings → Domains** and select your domain. For another provider, open its DNS settings.
2. In Shopify, choose **Domain settings → Edit DNS settings**.
3. Add a **CNAME** record. Enter `seller` in **Name** and `sh-saas-ssl.webkul.com` in **Points to** or **Target**.
4. Confirm the record, then [request activation](#activate-and-test-your-seller-domain).

![Shopify Add CNAME record dialog with seller as the name and sh-saas-ssl.webkul.com as the target](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/10/cnam1-1.webp)

### Cloudflare

1. Select your domain in Cloudflare and open **DNS → Records**.
2. Click **Add record** and select **CNAME**.

![Cloudflare DNS Records page with the Add record button highlighted](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/10/cloud1-1200x471.webp)

3. Enter `seller` in **Name** and `sh-saas-ssl.webkul.com` in **Target**.
4. Turn off the proxy so **Proxy status** reads **DNS only**, then select **Save**.

![Cloudflare CNAME setup with the proxy switched off and DNS only selected](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/11/ssh-1200x602.webp)

For more screenshots and step-by-step DNS instructions, see the [Seller URL Customisation Guide](../seller/seller-URL-customisation).

## Activate and test your seller domain

1. Email [Webkul support](mailto:support@webkul.com?subject=Activate%20seller%20domain) with your Shopify store domain, current seller URL and new subdomain. Webkul needs to activate the new address after you save the DNS record.
2. Once Webkul confirms activation, [update Google reCAPTCHA](./recaptcha) to include the new signup hostname, such as `seller.example.com`.
3. Open the new HTTPS address in a private window. Test login with an existing seller account. If registration is open, sign out and select **Join Now** to check the signup form and reCAPTCHA.
4. Once both forms work, [update your storefront links](./storefront-links) and any **Join as Seller** links in your theme.

If the address doesn’t open, check the CNAME target and confirm activation with Webkul. If you use Cloudflare, also check that the record still shows **DNS only**.

## White-label your API documentation {#request-a-branded-api-documentation-url}

1. In the marketplace admin, open **Feature Apps** and find **Multi-vendor API**.
2. Select **Enable**. The app automatically applies white labelling to your API documentation.
3. Open the API documentation link provided in the app and check the branding before sharing it with sellers or developers.

::: tip Need help with API branding?
If white labelling doesn’t appear automatically or you’d like us to change the branding, [contact Webkul support](mailto:support@webkul.com?subject=API%20documentation%20branding). Include your store domain, the documentation URL and a brief description of what you’d like changed.
:::

For help setting up API access and permissions, see the [Multi-vendor API guide](../featured-app/marketplace-miscellaneous-add-ons/multivendor-api).

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
