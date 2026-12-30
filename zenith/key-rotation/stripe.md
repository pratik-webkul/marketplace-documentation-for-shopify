---
title: Rotate the Stripe secret key
description: Rotate your Stripe secret key, save it in Multivendor Marketplace and restrict API access to marketplace IP addresses.
author: Chirag Tyagi
---

# Rotate the Stripe secret key

Use this guide for [Stripe Connect](../payment/stripe) or [Stripe Transfer](../payment/stripe-transfer). Before you start, check which integrations use the same key so you can update them before it expires. The screenshots show a Stripe sandbox.

Select any screenshot to open it at full size. Red outlines mark the controls used in each step.

## Step 1. Open API keys in Stripe {#rotate-the-key-in-stripe}

Sign in to the [Stripe Dashboard](https://dashboard.stripe.com/) and select the account connected to Multivendor Marketplace (MVM). Choose the sandbox for testing or live mode for real transactions. Under **Shortcuts**, click [API keys](https://dashboard.stripe.com/apikeys).

[![Stripe Dashboard sidebar with API keys under Shortcuts](/image/key-rotation/stripe-dashboard.png)](/image/key-rotation/stripe-dashboard.png)

Under **Secret keys**, find the key MVM uses. Check the last characters against your saved key. Open the three dots **…** at the right of that row and select **Rotate key**.

[![Stripe secret key menu with Rotate key highlighted](/image/key-rotation/stripe-menu.png)](/image/key-rotation/stripe-menu.png)

## Step 2. Set the old key’s expiry {#choose-when-the-old-key-stops-working}

1. In **Rotate secret key**, verify the selected key. Standard sandbox secrets start with `sk_test_` and live secrets start with `sk_live_`.
2. Under **Set key expiry**, open **Set an expiry date**. For a planned rotation, choose an interval that gives you time to update and test MVM. For example, **In 1 hour** gives you an hour to switch. If the key was exposed, choose **Now**.
3. Confirm the rotation. Stripe generates a replacement and retires the old key at the selected time. Expiry can take a few minutes to take effect.

[![Stripe expiry options from Now through In 7 days](/image/key-rotation/stripe-expiry.png)](/image/key-rotation/stripe-expiry.png)

## Step 3. Copy the new key and save it in MVM {#update-multivendor-marketplace-mvm}

In **Your new secret key**, click **Copy and close** and store the key in a password manager. Stripe displays the full value only once in this dialog.

[![Copy and close button in the new secret key dialog](/image/key-rotation/stripe-copy.png)](/image/key-rotation/stripe-copy.png)

1. In the MVM admin panel, go to **Orders → Checkout Payment Method** and open your existing Stripe configuration.
2. Open **Credentials** if shown. Paste the replacement into **Secret Key** for the matching environment. The screenshot shows **Development Secret Key** for sandbox testing.
3. Leave **Publish Key**, **Client ID** and [webhook settings](../payment/stripe-configuration) unchanged. Click **Save**. Update any other integrations that used the old key.

[![MVM development credentials with Secret Key between Publish Key and Client ID](/image/key-rotation/stripe-mvm.webp)](/image/key-rotation/stripe-mvm.webp)

## Step 4. Create an access policy in Stripe

Return to **API keys → Secret keys**. Find the replacement key, click **…** and select **Manage access policy**.

[![Manage access policy in the Stripe key menu](/image/key-rotation/stripe-manage.png)](/image/key-rotation/stripe-manage.png)

Open **Access policy** and select **+ Create a new policy**.

[![Stripe Access policy dropdown showing Create a new policy](/image/key-rotation/stripe-policy.png)](/image/key-rotation/stripe-policy.png)

Under **Details**, enter a **Name** such as `Marketplace servers` and an optional **Description**. Select **Default policy for new keys** if you want Stripe to apply this policy automatically to future keys. Leave it unchecked to restrict only the keys you select later. Click **Continue**.

[![Policy name and description with Default policy for new keys selected](/image/key-rotation/stripe-details.png)](/image/key-rotation/stripe-details.png)

## Step 5. Allow marketplace IP addresses

1. Under **Set access controls**, select **IP addresses**.
2. Open the [marketplace IP addresses to whitelist](../whitelisted-IPs/whitelisted-IPs#ip-addresses-to-whitelist). Enter every address from the current list in **IP addresses** and check that each appears separately.
3. Click **Continue**.

[![Stripe IP addresses access method with the marketplace server addresses entered](/image/key-rotation/stripe-ips.png)](/image/key-rotation/stripe-ips.png)

::: warning Check for shared keys
Stripe will block requests from addresses outside this list. If another integration uses the same key, check its server addresses before applying the policy.
:::

## Step 6. Assign the policy and review it

Under **Assign to keys**, select the replacement key you saved in MVM. Select additional keys only if they should use the same IP restrictions. Click **Continue**.

[![Assign to keys with one Stripe secret key selected](/image/key-rotation/stripe-assign.png)](/image/key-rotation/stripe-assign.png)

On **Summary**, check **Details**, **Access method**, **Allowed IP addresses** and **Keys protected**. Use the pencil icons to correct any mistakes, then click **Create policy**.

[![Stripe policy summary showing the allowed IP addresses, one protected key and Create policy](/image/key-rotation/stripe-summary.png)](/image/key-rotation/stripe-summary.png)

## Check the connection

Return to **API keys** and check the **Access policy** column for the replacement key. Run a sandbox checkout or transfer, or check the next expected live transaction. Open **… → View logs** for the new key and confirm the request succeeded.

If authentication fails, check the account, environment and saved key. If Stripe blocks the source IP, compare the policy with the current marketplace IP list. After the expiry time, confirm the old key appears under **Inactive**.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
