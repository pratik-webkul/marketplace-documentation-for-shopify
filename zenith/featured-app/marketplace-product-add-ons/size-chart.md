---
title: Size Chart
description: Size Chart
author: Chirag Tyagi
---

# User Guide for Size Chart



Introducing Size Chart Feature App for Shopify Multivendor Marketplace
---------------------------

Choosing the right size is an important part of the online shopping experience, especially for fashion, apparel, footwear, and other size-dependent products. Customers often struggle to determine which size will fit them best, leading to confusion, incorrect purchases, and product returns.

To make the shopping experience easier, we have introduced the Size Chart Feature App within the Webkul Multivendor Marketplace app for Shopify.

This feature allows both Admins and Sellers to create customizable size charts, define product measurements, add measurement instructions, and help customers select the right size for their needs.

Additionally, customers can use the Find My Size functionality to get size recommendations based on their height and weight.

Let's explore how to configure and use this feature.

## 1. Enable the Size Chart Feature App

To get started, the Admin needs to enable the Size Chart Feature App.

Follow these steps:

1. Navigate to the Multivendor Marketplace Admin Panel.
2. Open the Feature App section.
3. Locate the Size Chart feature app.
4. Enable the feature.

![Enable Size Chart Feature App](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/enablesizechart.webp)

Once enabled, the Size Chart functionality will become available in the Admin and Seller panels.

## 2. Admin End Configuration

After enabling the feature app, the Admin can manage size charts from the marketplace admin panel.

Navigate to:

**Multivendor Marketplace Admin Panel > Products > Size Chart**

Here, the Admin can view all the size charts created by both the Admin and Sellers.

The size chart listing includes charts created by the Admin as well as those created by individual Sellers.

![Size Chart Listing](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/addsizechart.webp)

### 2.1 Add a New Size Chart

To create a new size chart, click on the **Add Size Chart** button.

A size chart creation form will appear, allowing the Admin to configure the following details.

**Chart Name**

Enter a name for the size chart.

For example:

- Men's T-Shirt Size Chart
- Women's Dress Size Chart
- Shoe Size Chart
- Kids' Clothing Size Chart

**Unit**

Select the measurement unit for the size chart.

Available options include:

- Inches
- Centimeters
- No Unit

This allows the Admin to configure measurements according to the product requirements.

![Add New Size Chart](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartform.webp)

### 2.2 Configure Measurements

Under the Measurements section, the Admin can define the size chart structure.

The available options include:

- **+ Column:** Add additional measurement columns.
- **+ Row:** Add additional size rows.
- **Size:** Enter the size name, such as S, M, L, XL, etc.
- **Measurement Values:** Enter the corresponding measurements, such as length, chest, waist, or other product dimensions.

The Admin can customize the rows and columns according to the product category.

For example, a clothing size chart can include different sizes and their corresponding length and chest measurements.

### 2.3 How to Measure

The How to Measure section allows the Admin to provide instructions explaining how customers should measure themselves.

The Admin can:

- Add measurement instructions using the text editor.
- Upload an image to visually explain the measurement process.

This helps customers understand how to take accurate measurements before selecting a size.

### 2.4 Add Notes

The Notes section allows the Admin to provide additional information related to the size chart.

Any information added here will be displayed to customers on the product page along with the size chart.

For example, the Admin can mention that measurements are approximate or recommend choosing a larger size for a relaxed fit.

### 2.5 Configure Find My Size

The Find My Size functionality helps customers identify a suitable size based on their height and weight.

Under this section, the Admin can add multiple rows containing:

- **Max Height (Cm):** Specify the maximum height for a particular size.
- **Max Weight (Kg):** Specify the maximum weight for a particular size.
- **Size:** Select the recommended size.

The Admin can add multiple rows using the **+ Row** option.

For example:

| Max Height (Cm) | Max Weight (Kg) | Size |
| --- | --- | --- |
| 178 | 75 | M |
| 185 | 85 | L |
| 190 | 95 | XL |

Customers can enter their height and weight on the product page, and the system will suggest a suitable size based on the configured values.

**Important:** Add rows in ascending order, starting from the smallest size. The system suggests the first size that matches the customer's entered measurements.

This section is optional. If no rows are added, the Find My Size tab will remain hidden from customers.

### 2.6 Matching Logic

The Matching Logic section determines which products will display the size chart.

The Admin can assign size charts to products using the following conditions:

**1. Product**

Select specific products on which the size chart should appear.

After selecting this condition, a product selection form will open. The Admin can select individual products or all products and click Select.

**2. Collection**

Select specific Shopify collections.

The size chart will appear on products assigned to the selected collections.

**3. Product Type**

Select the required product types to display the size chart on products belonging to those types.

**4. Product Vendor**

Select specific product vendors.

The size chart will appear on products associated with the selected vendors.

**5. Product Tag**

Select specific product tags.

The size chart will be displayed on products containing the selected tags.

**6. All Products**

Select this condition to display the size chart across all products.

### 2.7 Matching Conditions: ANY vs ALL

The Admin can also decide how multiple matching conditions should work.

**Products Matching ANY Of The Conditions**

When this option is selected, a product only needs to satisfy at least one of the configured conditions for the size chart to appear.

For example, if the Admin selects a particular collection and a product tag, the size chart will appear when the product matches either condition.

**Products Matching ALL Of The Conditions**

When this option is selected, a product must satisfy all the configured conditions before the size chart is displayed.

For example, if the Admin selects a collection and a product tag, the product must belong to that collection and have the specified tag.

This gives the Admin greater flexibility in controlling where size charts appear.

### 2.8 Visual Content

The Admin can upload an image under the Visual Content section.

Supported image formats:

- JPG
- PNG
- WEBP

**Maximum image size:** 15 MB.

This image can be used to provide additional visual information related to the size chart.

Once all the required information has been configured, save the size chart.

## 3. Manage Size Charts Created by Sellers

The Admin can also monitor and manage size charts created by Sellers.

Navigate to:

**Multivendor Marketplace Admin Panel > Products > Size Chart**

The listing displays size charts created by both the Admin and Sellers.

Under the Chart For column, the Admin can identify whether a size chart was created by the Admin or by a Seller.

Additionally, the Admin can click the three-dot menu to check which Seller created a particular size chart.

The Admin also has the following management permissions:

- View Seller-created size charts.
- Edit Seller-created size charts.
- Delete Seller-created size charts.

This allows the Admin to maintain control over the size charts available across the marketplace.

## 4. Seller End Configuration

The Size Chart Feature App also allows Sellers to create and manage their own size charts directly from their Seller Panels.

To access this functionality, Sellers need to navigate to:

**Seller Panel > Products > Size Chart**

![Seller Size Chart Listing](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sellersizechart.webp)

Here, Sellers can:

- View size charts created by the Admin.
- View their own created size charts.
- Create new size charts.
- Edit and delete their own size charts.

### 4.1 Add a Size Chart as a Seller

To create a new size chart, the Seller needs to click on **Add Size Chart**.

The Seller will get the same size chart creation form available to the Admin.

Sellers can configure:

- Chart Name
- Measurement Units
- Measurements
- How to Measure Instructions
- Notes
- Find My Size
- Matching Logic
- Visual Content

The process of creating a size chart is the same as the Admin-side process explained above.

**Important Seller Permissions:**

- Sellers can create their own size charts.
- Sellers can edit and delete only the size charts they have created.
- Sellers cannot edit or delete size charts created by the Admin.
- Sellers can apply matching conditions only to their own products.

This ensures that Sellers can independently manage size information for their products while the Admin retains control over marketplace-level size charts.

## 5. Add the Size Chart Extension to the Shopify Product Page

After creating and assigning size charts, the Admin needs to add the Size Chart app block to the Shopify product page.

Follow these steps:

1. Open your Shopify Admin Panel.
2. Navigate to Sales Channels > Online Store.
3. Click Edit Theme.
4. Select the Products template.
5. Open the Default Product template.
6. From the template editor, click Add Block.
7. Navigate to the Apps section.
8. Select Product Size Chart.
9. Drag and drop the block to position it wherever you want the size chart option to appear on the product page.
10. Save the theme changes.

Once the extension is added, the size chart option will be available on the product page for products that match the configured conditions.

![Add Size Chart Block to Shopify Product Page](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/editsizechart.webp)

![Position Size Chart Block](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/extensionsizechart.webp)

## 6. Frontend Display

Once the size chart has been created, assigned to products, and the app block has been added to the Shopify theme, customers can view the size chart directly on the product page.

When customers visit a product that matches the configured conditions, they will see the **View Size Chart** option.

![View Size Chart on Product Page](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/viewfrontsizechart.webp)

By clicking this option, customers can access the size chart and view:

- Available sizes and their measurements.
- Measurement instructions.
- Additional notes provided by the Admin or Seller.
- Visual content uploaded with the size chart.
- Find My Size functionality, if configured.

![Size Chart Details](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartdisplay.webp)

### Find My Size on the Frontend

If the Admin or Seller has configured the Find My Size section, customers can enter their height and weight to receive a suitable size recommendation.

This helps customers make more informed purchasing decisions without having to manually compare every measurement.

![Find My Size on Product Page](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/findmysizechart.webp)

## 7. Translate Size Chart Labels

The Size Chart Feature App also supports label customization through the marketplace translation settings.

To customize the labels, navigate to:

**Multivendor Marketplace Admin Panel > Translation > Size Chart Label**

![Translate Size Chart Labels](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartlabel.webp)

From here, the Admin can modify the available Size Chart labels according to their preferred language.

This allows merchants to provide a more localized and user-friendly shopping experience for their customers.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)