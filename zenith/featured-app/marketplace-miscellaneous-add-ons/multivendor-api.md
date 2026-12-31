---
title: Multivendor API
description: Set up Multivendor API access, assign permissions, restrict API users by IP address and give sellers access to their data.
date: 2025-07-25
author: Chirag Tyagi
---

# User Guide for Multivendor Api

Here we are with the [Multivendor Marketplace](/zenith/introduction/overview.html) app for Shopify: Multi-vendor API.

**API** stands for Application programming interface which is a set of tools and protocols that will help you building sync and much more.

Till now, you were using the API Version 1 to allow users to access the Multi-vendor APIs in [Multi-vendor Marketplace app](/zenith/introduction/overview.html) for Shopify.

Now, we have introduced the **Multi-vendor API Version 3**.

With this upgraded version, you can allow the sellers to get access to Multi-vendor APIs and let them check the responses for various actions performed in the app.

**Please note: -**  
_The Multivendor API is currently not supported on JS or any other client-side implementation._

You have to enable this API feature from the feature app section so that you can access the API.

Moreover, this feature will have additional charges of USD20 per month over and above your current multivendor plan.

Let's understand this in detail.

**ENABLE API FEATURE**
----------------------

To enable the API feature you will have to visit **features app s**ection of the app. Find this app in the Multivendor Marketplace feature app section.

You have to enable this API feature from the featured app section so that you can access the API.

Besides that, this will have additional charges of USD20 per month over and above your current multivendor plan.

[![Multivendor API](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/mvmapi.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/mvmapi.webp)

Click the **ENABLE** button to activate the Multi-vendor API feature app.

 Features of Multi-vendor API Version 3
-----------------
*   Admin can **add multiple users** and **generate API credentials** to let them access Multi-vendor API for Version 3.
*   Admin can **assign permissions** to users for various resources such as Products, Orders & Account Info.
*   From the **Seller Listing** section, admin can **generate API credentials** for the sellers.
*   Sellers will get the access token & refresh token from their respective "**My Account**" sections.
*   After that, the seller will get **access to the Multi-vendor API** for the permitted fields.

**[Multi-vendor API Doc](https://mvmapi.webkul.com/api/v3/)** [](https://mvmapi.webkul.com/api/v3/)will be provided to the admin in the app.

> Please Note:-  
> 1\. With the upgraded Multi-vendor API Version 3, You can allow both Users & sellers to access the API with desired permissions.
> 
> So, the provided API credentials will work separately for both of them i.e.
> 
> User will have the permission to access admin's data while the sellers will be permitted to access their own seller panel data.  It's all depends on the assigned permissions.
> 
> 2\. The API rate limit is 2 API calls per second

 API Doc
------------

API Doc includes all the URLs listed in POST, GET, PUT & DELETE method.

**POST Method** of the API is where developers can interface with other API or system to get the desired outcome. It is more often utilized to create new resources.

**GET Method** of API is to read or retrieve a representation of a resource or information.

**PUT Method** of the API is where developers can interface with other API or system to get the desired outcome. It is more often utilized to update existing resources.

**DELETE Method** of API is to delete resources from the database.

![apiv3](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/api3.webp)

**Base URL**: [https://mvmapi.webkul.com/api/v3/](https://mvmapi.webkul.com/api/v3/)

How to Add Users?
------------------

As soon as you enable the Multi-vendor API feature app, the **Multi-vendor API** menu gets reflected in the side menu of the admin panel.

![apiv3 image1](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapione-1200x606.webp)

Clicking this button, You will be redirected to the API Credentials section. Just click the "**Add User**" button & fill the details to add users & assign permissions to them.

![apiv3 img2](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapitwo-1200x606.webp)

Clicking the **Add User** button, you need to fill the User details such as User name, user email, and password.

![apiv3 img3](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapithree-1-1200x606.webp)

Now, click the **Continue** button to set the resource permission for the API. Click the checkboxes to assign permission to the users for various resources.

![apiv3 img4](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapifour-1200x606.webp)

Now, click the **Save** button to save the settings.

This way, you can add user & assign certain permissions to let him/her access the Multi-vendor API. You can anytime **disable** or **revoke** the user as per the requirement.

![apiv3 img5](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapifive-1200x606.webp)

## Restrict API access by IP address for a user {#restrict-api-access-by-ip}

You can limit an existing API user's credentials to requests from specific IP addresses or network ranges. If **Enforce IP Restriction** is off, the store-level setting applies.

1. In the Multivendor Marketplace (MVM) admin panel, open **Multivendor API**. On the **API Credentials** page, find the user and click the three dots in the **Action** column.

   ![Three-dot menu for the selected API user](/image/multivendor-api/user-actions.webp)

2. Select **IP Restriction**.

   ![IP Restriction in the user's Action menu](/image/multivendor-api/ip-menu.webp)

3. Turn on **Enforce IP Restriction**.
4. Under **Allowed IPs**, enter the public IP address or CIDR range of the server that calls the MVM API. Press **Enter** after each entry.
5. Click **Save**.

   ![Enforce IP Restriction turned on, with Allowed IPs and Save highlighted](/image/multivendor-api/allowed-ips.webp)

To verify the restriction, make a permitted API request from an allowed server using this user's credentials. The same request from an unlisted address should be blocked.

If your firewall also needs to accept requests **from MVM** to your server, see [Whitelisted IPs](../../whitelisted-IPs/whitelisted-IPs.md#ip-addresses-to-whitelist). That list covers traffic in the opposite direction.

 How to Allow Sellers to Get Access to APIs?
-------------------------

#### **ADMIN PANEL**

You can allow sellers to get the API credentials & let them access Multi-vendor APIs with limited permissions.

You need to follow the below-given steps:-

*   Visit the **Sellers** section of the Multi-vendor app.
*   Click the **Seller Listing** menu.
*   Select the seller to which you want to permit the API access.

![apiv3 img6](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapisix-1200x606.webp)

*   Visiting the Edit Seller section of the app, scroll down to the bottom to get the option to Generate API credentials for your sellers.
*   Click the **Generate API Credentials** button & generate the tokens to access the APIs.

![apiv3 img7](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapiseven-1200x606.webp)

As soon as the admin clicks the Generate API credentials button, a pop-up appears and you will be asked to set resource permissions for your sellers. Enable the **checkbox** to assign permission.

![apiv3 img8](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapieight-1-1200x606.webp)

Clicking the **Save** button, a unique access token gets generated for the seller that will reflect at the seller side too.

Now, once you generate the credentials & enable the checkbox "**Send Notification to Seller**", the sellers will receive an email regarding the same.

Later if required, admin can update the token. He needs to click the "**Update Permissions**" button and then, click the "**Save**" button to get a new access token.

![apiv3 img9](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapinine-1200x606.webp)

Now, click the **SAVE** button.

![apiv3 img0](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapiten-1200x606.webp)

> **POINT TO BE NOTED**
> 
> Once you update the permission and click the Save Changes button, a new access token gets generated.
> 
> So, make sure that you have checked the checkbox "**Send Notification to Seller**" to send an automatic mail to notifiy the seller about the new update.

You will have the option to configure the email from the "Mail Configuration" menu of the app.

![apiv3 img11](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapieleven-1200x606.webp)

This way, you can generate API credentials for the sellers.

**SELLER PANEL**
----------------

To get the API credentials, the seller needs to visit his "**My Account**" section of his/her seller panel. 

![apiv3 img12](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapitwelve-1200x606.webp)

In the **My Account** section, the seller will get the API credentials. 

![apiv3 img13](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/mvmapithirteen-1200x606.webp)

Now, the seller will get the Multi-vendor API access to check the response of certain actions. 

IMPORTANT NOTE
--------------

Access Token Validity:-

> The unique access token will be valid for  
> **1 YEAR** for the **Users**  
> **30 DAYS** for the **sellers.**  

Refresh Token Validity:-

> The refresh token will be valid for  
> **2 YEARS** for both Users & Sellers.

 How to check the response?
----------------------
Using the provided API credentials, both users and sellers can check responses for specific actions performed in the app.

After you share the API documentation with the user or seller, they can view the responses by following these steps:

1.  Open the API documentation.
2.  Click the **Authorize** button.

![apiv3 ](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/ap1.webp)

*   Clicking the Authorize button, get the option to enter the value as **Bearer {access\_token}** and click the **Authorize** button.  
    **NOTE**: The value that needs to be entered in the box: **Bearer {access\_token}**. You need to add 'Bearer' prior to the access token. Here is an example: **Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9**

![apiv3 img15](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/ap2.webp)

*   Click the **Done** button.

![apiv3 img216](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/v3api3-1-1200x574.webp)

*   Now, the seller/user will open any of the resources to check the response.

![apiv3 img17](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/ap3.webp)

*   Click the **Try it out** button to check the action.

![apiv3 img18](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/ap4.webp)

*   Lastly, click the **Execute** button.

![apiv3 img19](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/ap5.webp)

This way, the seller/user can get the response for different actions performed in the app.

That's all about the Multi-vendor API feature app.

### Demo

[https://multivendor-marketplace-4.myshopify.com/pages/demo](https://multivendor-marketplace-4.myshopify.com/pages/demo)

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)

