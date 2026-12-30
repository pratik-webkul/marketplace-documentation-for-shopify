---
title: Rotate the PayPal Payout secret
description: Generate a replacement secret for your existing PayPal app and update seller payouts in Multivendor Marketplace.
author: Chirag Tyagi
---

# Rotate the PayPal Payout secret

## Step 1. Edit your existing PayPal app {#generate-a-secret-in-paypal}

1. Sign in to [PayPal Developer](https://developer.paypal.com/) with the account that owns your payout app.
2. Go to **Dashboard → Apps & Credentials** to open [API Credentials](https://developer.paypal.com/dashboard/applications).
3. Select **Live** for real payouts or **Sandbox** for testing. The screenshots show Sandbox.
4. Under **REST API apps**, find the existing app whose **Client ID** matches **PayPal Client ID** in Multivendor Marketplace (MVM).
5. Click the three dots **⋮** at the right of that app’s row and select **Edit**. Choosing **Delete** here would remove the app.

[![PayPal REST API app menu showing Edit above Delete](/image/key-rotation/paypal-edit.png)](/image/key-rotation/paypal-edit.png)

## Step 2. Generate the second key

1. Under **API credentials**, note the **Created** date and time beside **Secret key 1**. You’ll use this to identify the old key later.
2. Click **+ Add Second Key** below **Secret key 1**. If two keys already exist, check which integrations use each key before removing either one.
3. When **Secret key 2** appears, click the copy icon beside it. Keep **Secret key 1** active while you update MVM.

[![PayPal API credentials showing Add Second Key below Secret key 1](/image/key-rotation/paypal-second.png)](/image/key-rotation/paypal-second.png)

## Step 3. Save the second key in MVM {#update-multivendor-marketplace-mvm}

Before switching keys, [confirm IP whitelisting with PayPal](#ask-paypal-to-whitelist-the-marketplace-ip-addresses).

1. In the MVM admin panel, open **Payment → Seller Payment Configuration**.
2. Open **PayPal Payout Configuration** for **PayPal**. Paste **Secret key 2** into **PayPal Secret Key**.
3. Leave **PayPal Client ID**, **AutoPay to Seller** and the payout schedule unchanged. Save the configuration.

[![MVM PayPal Payout Configuration showing PayPal Secret Key below PayPal Client ID](/image/key-rotation/paypal-mvm.webp)](/image/key-rotation/paypal-mvm.webp)

## Step 4. Verify the change {#verify-the-change}

Check the next scheduled payout in MVM and PayPal activity. Match the recipient, amount and status before retrying any failed payment. If authentication fails, keep the old key active and recheck the app, environment and secret you copied.

## Step 5. Disable or delete the old key {#disable-the-old-secret}

1. Once the payout succeeds and all other integrations using the old key have switched, return to **Apps & Credentials** and select **⋮ → Edit** for the same app.
2. Under **API credentials**, identify the old key by the creation time you noted in step 2. In this example, it’s **Secret key 1**.
3. Click **⋮** beside the **old key** and choose **Disable**. If you’re sure you no longer need it, you can choose **Delete** instead. Keep **Secret key 2** active.

[![Menu beside the original Secret key 1 showing Disable and Delete while Secret key 2 remains in place](/image/key-rotation/paypal-retire.png)](/image/key-rotation/paypal-retire.png)

## Ask PayPal to whitelist the marketplace IP addresses

::: warning IMPORTANT NOTE
Open [IP addresses to whitelist](../whitelisted-IPs/whitelisted-IPs#ip-addresses-to-whitelist) and copy the full list. Ask PayPal Support to allow all of these marketplace server IP addresses for your PayPal Payouts integration. Confirm with PayPal that the addresses are allowed before switching keys. Never include your secret key in the request.
:::

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
