---
title: Rotate the SMTP password
description: Replace an SMTP credential or Gmail app password in Multivendor Marketplace and check delivery of seller notifications.
author: Chirag Tyagi
---

# Rotate the SMTP password

In the Multivendor Marketplace (MVM) admin panel, open **Mail Settings → Mail Settings** and check **Mail Type**. Follow these steps for **SMTP**. If you see **Google OAuth**, use the [Google OAuth setup guide](../mail-configuration/google-oauth-smtp) instead.

## Create a replacement with your mail provider

Check **SMTP Host** and **SMTP Username** to identify the sending account. Choose the instructions for that account.

### Gmail with an app password

Google issues a new app password for each rotation. Keep the old entry until you have tested the replacement.

1. Sign in to the sending Google Account. Check that 2-Step Verification is on.
2. Open [App passwords](https://myaccount.google.com/apppasswords). Enter a distinct name such as `MVM mail December` and select **Create**.

![Google App passwords showing the App name field, Create button and trash icon for the existing entry](/image/key-rotation/gmail-create.png)

The highlighted trash icon removes an existing password. Leave it alone for now.

In **Generated app password**, copy the 16-character password to a password manager before selecting **Done**. If the option is missing, check [Google’s account restrictions](https://support.google.com/accounts/answer/185833).

![Google Generated app password dialog with the password concealed and Done at the bottom right](/image/key-rotation/gmail-generated.png)

[Google Account screenshots from Options Software, page 3](https://www.options.com.au/DocumentsHelp/2_SalesandStock%28DataEntry%29/EmailSetup.pdf#page=3)

### Other SMTP providers

Open the provider’s SMTP credentials page for the sending account. Create a replacement SMTP password or sending key. If the provider issues a username with the new password, keep both together. If resetting the password immediately invalidates the old one, have MVM open and ready to update.

## Save the new password in MVM

1. Return to **Mail Settings → Mail Settings**. Keep **Mail Type** set to **SMTP**.
2. Paste the replacement into **Password**. Update **SMTP Username** only if the provider issued a new one.
3. Keep the existing host, port, encryption and sender details. Click **Save**.

![MVM Mail Settings showing SMTP Username, Password and Save](/image/key-rotation/smtp-mvm.webp)

## Confirm delivery and remove the old password

Trigger an enabled marketplace notification for a test seller you control. Check the inbox and spam folder. If the message is missing, check the provider’s delivery logs and [SMTP settings](../mail-configuration/mail-smtp).

After delivery succeeds, revoke the old credential if it is still active and no other app uses it. For Gmail, return to **App passwords** and find the original entry by name. Click the trash icon beside that entry and confirm removal. Keep the new entry and check that the next notification arrives.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)
