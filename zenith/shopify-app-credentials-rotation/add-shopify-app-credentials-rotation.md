---
title: How to rotate keys for the Seller Shopify Store Connector app
description: Rotate the client secret for the Shopify app that connects a seller's store to the marketplace.
author: Chirag Tyagi
---

# How to rotate keys for the Seller Shopify Store Connector app

Rotate the client secret for the Shopify app that a seller uses to connect their store to the Multivendor Marketplace app. The Client ID stays the same. Complete the Shopify Dev Dashboard and seller panel steps in order so the seller connection can use the new secret.

## Step 1: Open the seller's app in Shopify Dev Dashboard

Go to the [Shopify Dev Dashboard](https://dev.shopify.com/dashboard) and open the app created for this seller's Shopify store connection. The seller may have created the app. Confirm that the app belongs to the store connection you are updating.

![Shopify Dev Dashboard with the seller's app selected](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/devdash.webp)

## Step 2: Generate a new client secret

In the app's settings, find the client secret and select **Rotate**.

![Rotate the client secret in Shopify Dev Dashboard](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/clientkeyrotate.webp)

Review the confirmation and select **Generate new secret** to continue.

![Confirm generation of a new client secret](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/confirmrotate.webp)

Keep the new secret available for the next steps. Do not share it in screenshots, email, or support tickets.

## Step 3: Open the seller app configuration in the marketplace

Sign in to the marketplace seller panel. Open **Configuration → Seller Sync App Configuration** and find the connected Shopify app. Select **Rotate** in the app configuration.

![Rotate the seller app credentials in the marketplace seller panel](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/mvmrotate.webp)

## Step 4: Save the new secret in the seller panel

Return to the Shopify Dev Dashboard and copy the newly generated client secret.

![Copy the newly generated client secret in Shopify Dev Dashboard](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/devnewkeycopy.webp)

In the seller panel, enter the new value in **Secret Key** and save the updated credentials. Keep the existing **API Key** unchanged.

![Enter the new client secret in the marketplace seller panel](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/mvmaddnewkey.webp)

## Step 5: Revoke the old secret in Shopify Dev Dashboard

After saving the new secret in the seller panel, return to the Shopify Dev Dashboard and revoke the old client secret.

![Revoke the old client secret in Shopify Dev Dashboard](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/revokeoldkeyshopify.webp)

## Step 6: Remove the old secret from the marketplace

Return to **Configuration → Seller Sync App Configuration** in the seller panel and delete the old secret if it is still listed. Save the change.

Check that the seller's Shopify store connection is working and that a recent sync completes successfully. If the connection fails, contact Webkul support with the app name and a redacted error message. Do not send either secret.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
