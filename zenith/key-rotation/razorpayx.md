---
title: Rotate RazorpayX API keys
description: Regenerate your RazorpayX Key ID and Secret, replace the old credentials in Multivendor Marketplace and verify seller payouts.
author: Chirag Tyagi
---

# Rotate RazorpayX API keys

Use this guide to replace an existing key for [RazorpayX seller payouts](../payment/razorpayx). The screenshots show Test mode.

<!-- #region rotation -->
::: warning IMPORTANT
Before a planned rotation, settle pending seller payouts. Once you save the new configuration in Multivendor Marketplace (MVM), previous orders are no longer eligible for payout.

RazorpayX and the Razorpay Payment Gateway share the Key ID and Secret for this account. Identify every integration that uses the old key so you can update each one before it expires.
:::

## Regenerate the key in RazorpayX {#regenerate-the-key}

1. Sign in to the [RazorpayX dashboard](https://x.razorpay.com/auth) as the account owner. Click the profile icon in the upper-right corner.

   ![Profile icon beside Create New](/image/razorpayx/profile.webp)

2. Select **My Account & Settings**.

   ![My Account & Settings in the profile menu](/image/razorpayx/settings.webp)

3. Open **Developer Controls**. Check that **Dashboard Mode** matches your integration. Use **Test** for simulated payouts and **Live** for real payouts.

   ![Developer Controls with Dashboard Mode set to Test](/image/razorpayx/controls.webp)

4. Under **API Keys**, click **Regenerate Keys**.

   ![Regenerate Keys button on the right of the API Keys section](/image/razorpayx/regenerate.webp)

5. In **Roll Key**, choose [when to deactivate the old key](https://razorpay.com/docs/x/dashboard/api-keys/) and click **Ok**.

   - **Deactivate old key in 24 hours** gives you time to update and test each integration during a planned rotation.
   - **Deactivate old key Immediately** stops the old key from working right away. Choose this if the secret was exposed.

   ![Roll Key dialog with both deactivation options and Ok highlighted](/image/razorpayx/timing.webp)

6. Complete **OTP Verification** and click **Submit**. In Live mode, enter the OTP sent to your registered mobile number.

   ![OTP entry and Submit button](/image/razorpayx/verify.webp)

7. In **New API Key**, click **Download Key Details**. Store the new **Key ID** and **Secret** securely before closing the dialog. RazorpayX only shows the secret once.

   ![Download Key Details in the New API Key dialog](/image/razorpayx/download.webp)

## Replace the old keys in MVM {#replace-the-old-keys}

1. In the MVM admin panel, go to **Payment → Select Payment Methods**.
2. Open the **three-dot menu** beside **RazorpayX** and select **Admin Payment Configuration**.
3. Clear the old **Key ID** and **Secret Key**. Paste the new Key ID and Secret from the same download, then save the configuration.
4. Update any other integration that uses the old key. For Live mode, confirm that the account still has payout access and that all [marketplace IP addresses](../whitelisted-IPs/whitelisted-IPs.md#ip-addresses-to-whitelist) are on the RazorpayX allowlist.
5. In Test mode, run a payout for a new test order. In Live mode, check the next scheduled payout. Compare its status in **Seller Payment** and RazorpayX. If you chose the 24-hour window, finish switching integrations before RazorpayX automatically deactivates the old key. Remove obsolete copies from your credential store.

<!-- #endregion rotation -->

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
