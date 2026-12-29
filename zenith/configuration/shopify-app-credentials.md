---
title: How to rotate Shopify app keys
description: Rotate keys for Seller Shopify Store Connector every 6 months and admin-created Shopify Custom Apps every 3 months.
author: Chirag Tyagi
---

# How to rotate Shopify app keys

Multivendor Marketplace requires regular key rotation for both Shopify integrations.

| Integration | Who must rotate the client secret | Mandatory rotation interval |
| --- | --- | --- |
| Seller Shopify Store Connector | Seller | Every **6 months** |
| Shopify Custom Apps created by the marketplace admin | Marketplace admin | Every **3 months** |

Start with the store you want to connect. A seller’s store and the marketplace owner’s store can use different Shopify apps. Check the **Client ID** in the Shopify Dev Dashboard against the **API Key** in the relevant panel before changing anything.

| If you manage | Open | Setup guide |
| --- | --- | --- |
| A seller’s Shopify store | Seller panel → Configuration → Seller Sync App Configuration | [Seller Shopify Store Connector](../featured-app/connector/seller-shopify-store-connector.md) |
| The marketplace owner’s Shopify store | Marketplace admin panel → Configuration → Shopify Custom Apps | [Shopify Custom Apps](./shopify-custom-apps.md) |

For a legacy app created in Shopify admin, follow the legacy instructions in the relevant setup guide. Its Admin API access token and client secret serve different purposes.

For an app created in the Shopify Dev Dashboard, rotate the **client secret**. The **Client ID** stays the same. If you use separate apps for the seller and marketplace stores, complete the process for each app separately.

::: warning Before you start
For routine rotation, confirm with Webkul support that the integration can verify requests with both secrets during the change and arrange to replace access tokens for every connected store. Shopify continues signing webhooks with the old secret until you revoke it.

If someone is actively misusing the secret, [Shopify recommends revoking it immediately](https://shopify.dev/docs/apps/build/authentication-authorization/client-secrets/rotate-revoke-client-credentials). Store sync may stop until you restore access.
:::

## Generate a new client secret

1. In the [Shopify Dev Dashboard](https://dev.shopify.com/dashboard), open **Apps**, select the connected app and open **Settings**.
2. Under **Credentials**, match the **Client ID** to the **API Key** in your marketplace or seller panel.
3. Select **Rotate** beside the client secret and confirm **Generate new secret**.
4. Copy the secret marked **New**. Keep it out of screenshots, email and support tickets.

## Update the connection

Choose the panel that uses this app. If the existing connection has no editable credentials, contact Webkul support before continuing. Avoid creating a duplicate connection.

### Seller Shopify Store Connector

1. In the seller panel, open **Configuration → Seller Sync App Configuration**.
2. Check the store domain, such as `your-store.myshopify.com`. Keep the **API Key** unchanged and replace **Secret Key** with the new client secret.
3. Save the change. If you see **Save and Install**, follow the [seller connector authorization steps](../featured-app/connector/seller-shopify-store-connector.md) for that store.

### Shopify Custom Apps

1. In the marketplace admin panel, open **Configuration → Shopify Custom Apps** and locate the matching app.
2. For the **New Custom App** form, keep **API Key** unchanged. The [Shopify Custom Apps setup guide](./shopify-custom-apps.md) uses the field labeled **Access Token** for the client secret on this form only. Never put the secret in a legacy app’s Admin API access token field.
3. Save the change and complete any **Save & Install** prompts in Shopify for the marketplace store.

## Verify access and revoke the old secret

1. Check a recent sync. For example, update a test product in the seller store and confirm the change reaches the marketplace if product updates are enabled. For an admin app, test a marketplace action that uses that app.
2. Ask Webkul support to confirm that every store’s stored access tokens have been replaced under the new secret. A successful sync alone cannot prove this while both secrets work.
3. Once confirmed, return to **Settings → Credentials** in the Dev Dashboard and revoke the **old** secret. Tokens still tied to it will stop working.
4. Repeat the same test and check that new updates arrive. If sync fails, report the app name, time of the failed update and a redacted error message to Webkul support.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
