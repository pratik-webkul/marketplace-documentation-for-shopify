---
title: Set up reCAPTCHA for seller signup
description: Configure Google reCAPTCHA for seller signup and troubleshoot the checkbox.
author: Chirag Tyagi
---

# Set up reCAPTCHA for seller signup

Google reCAPTCHA is required for seller signup. It adds a checkbox to the registration form. Use the domain where applicants complete the form, which may differ from your Shopify storefront.

## Find your signup domain

Open **Configuration → Instructions For Marketplace** in the marketplace admin. Copy [Your Public URL for Your Sellers](./seller-urls), open it in a private window and select **Join Now**. Use the hostname you see on the registration form.

| Signup address | Domain to enter in Google |
| --- | --- |
| `https://demo-store.sp-seller.webkul.com` | `demo-store.sp-seller.webkul.com` |
| `https://seller.example.com` | `seller.example.com` |

Leave out `https://`, paths and trailing slashes. If you recently [connected a custom domain](./custom-domains), check which address the form now uses.

## Register the signup domain

1. Sign in to the [Google reCAPTCHA admin console](https://www.google.com/recaptcha/admin/create) and start a new registration.
2. Enter a label you’ll recognize, such as **Seller signup**.
3. Choose **Challenge (v2)** and select the **I’m not a robot** checkbox. The marketplace signup form uses the v2 checkbox.
4. Under **Domains**, add the hostname from the table above using your own store’s address. Complete the required fields and submit the registration.
5. Keep the **site key** and **secret key** from this registration available while you configure the app.

![Google registration form showing the v2 checkbox and the Domains field](https://cdnblog.webkul.com/blog/wp-content/uploads/2022/09/screenshot-cdnblog.webkul.com-2022.09.02-11_01_53-1200x581.png)

## Connect the marketplace

1. In the marketplace admin, open **Configuration → Google reCaptcha Configuration**. If you see a dashboard warning about seller signup, this is where you can resolve it.
2. Enable **Google reCaptcha** to display the configuration fields.

![Marketplace dashboard with the reCaptcha Configuration menu highlighted](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/09/recapta.webp)

3. Paste the **site key** into the site key field and the **secret key** into the secret key field. Both keys must come from the same registration.

![Google reCAPTCHA configuration in the marketplace admin](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/09/googlerecaptcha.webp)

### Choose the checkbox language

Use **Select Recaptcha Language** to choose the language sellers should see on the checkbox, then click **Save**. You can return here to change the language later.

![Language selector in the marketplace reCAPTCHA settings](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/09/recaptchalanguage.webp)

::: tip Custom signup templates
If you [customized your signup template](./seller-design), contact [Webkul support](mailto:support@webkul.com?subject=Custom%20signup%20reCAPTCHA) for help connecting the checkbox. Share the signup URL and keep the secret key out of emails and screenshots.
:::

## Verify signup

Open the seller login page in a private window, choose **Join Now**, complete the checkbox and submit a test application.

![The reCAPTCHA checkbox on the seller signup form](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/recaptcha.webp)

## Troubleshoot signup

| Problem | What to check |
| --- | --- |
| **Join Now** is missing | Check [Restrict Seller Signup](./seller-urls#if-join-now-is-missing) before testing. |
| Invalid domain | Compare the signup hostname with the domain registered in Google. If you changed to a custom domain, add the new hostname. |
| Checkbox missing | Check that reCAPTCHA is enabled and that both keys belong to the same v2 checkbox registration. |
| Wrong language | Open **Google reCaptcha Configuration**, select the language and save again. |

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
