import{_ as i,c as a,o as l,ag as t,j as e,a as n}from"./chunks/framework.BCFlG0KT.js";const g=JSON.parse('{"title":"Size Chart","description":"Size Chart","frontmatter":{"title":"Size Chart","description":"Size Chart","author":"Chirag Tyagi"},"headers":[],"relativePath":"zenith/featured-app/marketplace-product-add-ons/size-chart.md","filePath":"zenith/featured-app/marketplace-product-add-ons/size-chart.md"}'),r={name:"zenith/featured-app/marketplace-product-add-ons/size-chart.md"};function s(c,o,d,h,p,m){return l(),a("div",null,[...o[0]||(o[0]=[t('<h1 id="user-guide-for-size-chart" tabindex="-1">User Guide for Size Chart <a class="header-anchor" href="#user-guide-for-size-chart" aria-label="Permalink to &quot;User Guide for Size Chart&quot;">​</a></h1><h2 id="introducing-size-chart-feature-app-for-shopify-multivendor-marketplace" tabindex="-1">Introducing Size Chart Feature App for Shopify Multivendor Marketplace <a class="header-anchor" href="#introducing-size-chart-feature-app-for-shopify-multivendor-marketplace" aria-label="Permalink to &quot;Introducing Size Chart Feature App for Shopify Multivendor Marketplace&quot;">​</a></h2><p>Choosing the right size is an important part of the online shopping experience, especially for fashion, apparel, footwear, and other size-dependent products. Customers often struggle to determine which size will fit them best, leading to confusion, incorrect purchases, and product returns.</p><p>To make the shopping experience easier, we have introduced the Size Chart Feature App within the Webkul Multivendor Marketplace app for Shopify.</p><p>This feature allows both Admins and Sellers to create customizable size charts, define product measurements, add measurement instructions, and help customers select the right size for their needs.</p><p>Additionally, customers can use the Find My Size functionality to get size recommendations based on their height and weight.</p><p>Let&#39;s explore how to configure and use this feature.</p><h2 id="_1-enable-the-size-chart-feature-app" tabindex="-1">1. Enable the Size Chart Feature App <a class="header-anchor" href="#_1-enable-the-size-chart-feature-app" aria-label="Permalink to &quot;1. Enable the Size Chart Feature App&quot;">​</a></h2><p>To get started, the Admin needs to enable the Size Chart Feature App.</p><p>Follow these steps:</p><ol><li>Navigate to the Multivendor Marketplace Admin Panel.</li><li>Open the Feature App section.</li><li>Locate the Size Chart feature app.</li><li>Enable the feature.</li></ol>',11),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/enablesizechart.webp",alt:"Enable Size Chart Feature App",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/enablesizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("p",null,"Once enabled, the Size Chart functionality will become available in the Admin and Seller panels.",-1),e("h2",{id:"_2-admin-end-configuration",tabindex:"-1"},[n("2. Admin End Configuration "),e("a",{class:"header-anchor",href:"#_2-admin-end-configuration","aria-label":'Permalink to "2. Admin End Configuration"'},"​")],-1),e("p",null,"After enabling the feature app, the Admin can manage size charts from the marketplace admin panel.",-1),e("p",null,"Navigate to:",-1),e("p",null,[e("strong",null,"Multivendor Marketplace Admin Panel > Products > Size Chart")],-1),e("p",null,"Here, the Admin can view all the size charts created by both the Admin and Sellers.",-1),e("p",null,"The size chart listing includes charts created by the Admin as well as those created by individual Sellers.",-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/addsizechart.webp",alt:"Size Chart Listing",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/addsizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),t('<h3 id="_2-1-add-a-new-size-chart" tabindex="-1">2.1 Add a New Size Chart <a class="header-anchor" href="#_2-1-add-a-new-size-chart" aria-label="Permalink to &quot;2.1 Add a New Size Chart&quot;">​</a></h3><p>To create a new size chart, click on the <strong>Add Size Chart</strong> button.</p><p>A size chart creation form will appear, allowing the Admin to configure the following details.</p><p><strong>Chart Name</strong></p><p>Enter a name for the size chart.</p><p>For example:</p><ul><li>Men&#39;s T-Shirt Size Chart</li><li>Women&#39;s Dress Size Chart</li><li>Shoe Size Chart</li><li>Kids&#39; Clothing Size Chart</li></ul><p><strong>Unit</strong></p><p>Select the measurement unit for the size chart.</p><p>Available options include:</p><ul><li>Inches</li><li>Centimeters</li><li>No Unit</li></ul><p>This allows the Admin to configure measurements according to the product requirements.</p>',12),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartform.webp",alt:"Add New Size Chart",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartform.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),t('<h3 id="_2-2-configure-measurements" tabindex="-1">2.2 Configure Measurements <a class="header-anchor" href="#_2-2-configure-measurements" aria-label="Permalink to &quot;2.2 Configure Measurements&quot;">​</a></h3><p>Under the Measurements section, the Admin can define the size chart structure.</p><p>The available options include:</p><ul><li><strong>+ Column:</strong> Add additional measurement columns.</li><li><strong>+ Row:</strong> Add additional size rows.</li><li><strong>Size:</strong> Enter the size name, such as S, M, L, XL, etc.</li><li><strong>Measurement Values:</strong> Enter the corresponding measurements, such as length, chest, waist, or other product dimensions.</li></ul><p>The Admin can customize the rows and columns according to the product category.</p><p>For example, a clothing size chart can include different sizes and their corresponding length and chest measurements.</p><h3 id="_2-3-how-to-measure" tabindex="-1">2.3 How to Measure <a class="header-anchor" href="#_2-3-how-to-measure" aria-label="Permalink to &quot;2.3 How to Measure&quot;">​</a></h3><p>The How to Measure section allows the Admin to provide instructions explaining how customers should measure themselves.</p><p>The Admin can:</p><ul><li>Add measurement instructions using the text editor.</li><li>Upload an image to visually explain the measurement process.</li></ul><p>This helps customers understand how to take accurate measurements before selecting a size.</p><h3 id="_2-4-add-notes" tabindex="-1">2.4 Add Notes <a class="header-anchor" href="#_2-4-add-notes" aria-label="Permalink to &quot;2.4 Add Notes&quot;">​</a></h3><p>The Notes section allows the Admin to provide additional information related to the size chart.</p><p>Any information added here will be displayed to customers on the product page along with the size chart.</p><p>For example, the Admin can mention that measurements are approximate or recommend choosing a larger size for a relaxed fit.</p><h3 id="_2-5-configure-find-my-size" tabindex="-1">2.5 Configure Find My Size <a class="header-anchor" href="#_2-5-configure-find-my-size" aria-label="Permalink to &quot;2.5 Configure Find My Size&quot;">​</a></h3><p>The Find My Size functionality helps customers identify a suitable size based on their height and weight.</p><p>Under this section, the Admin can add multiple rows containing:</p><ul><li><strong>Max Height (Cm):</strong> Specify the maximum height for a particular size.</li><li><strong>Max Weight (Kg):</strong> Specify the maximum weight for a particular size.</li><li><strong>Size:</strong> Select the recommended size.</li></ul><p>The Admin can add multiple rows using the <strong>+ Row</strong> option.</p><p>For example:</p><table tabindex="0"><thead><tr><th>Max Height (Cm)</th><th>Max Weight (Kg)</th><th>Size</th></tr></thead><tbody><tr><td>178</td><td>75</td><td>M</td></tr><tr><td>185</td><td>85</td><td>L</td></tr><tr><td>190</td><td>95</td><td>XL</td></tr></tbody></table><p>Customers can enter their height and weight on the product page, and the system will suggest a suitable size based on the configured values.</p><p><strong>Important:</strong> Add rows in ascending order, starting from the smallest size. The system suggests the first size that matches the customer&#39;s entered measurements.</p><p>This section is optional. If no rows are added, the Find My Size tab will remain hidden from customers.</p><h3 id="_2-6-matching-logic" tabindex="-1">2.6 Matching Logic <a class="header-anchor" href="#_2-6-matching-logic" aria-label="Permalink to &quot;2.6 Matching Logic&quot;">​</a></h3><p>The Matching Logic section determines which products will display the size chart.</p><p>The Admin can assign size charts to products using the following conditions:</p><p><strong>1. Product</strong></p><p>Select specific products on which the size chart should appear.</p><p>After selecting this condition, a product selection form will open. The Admin can select individual products or all products and click Select.</p><p><strong>2. Collection</strong></p><p>Select specific Shopify collections.</p><p>The size chart will appear on products assigned to the selected collections.</p><p><strong>3. Product Type</strong></p><p>Select the required product types to display the size chart on products belonging to those types.</p><p><strong>4. Product Vendor</strong></p><p>Select specific product vendors.</p><p>The size chart will appear on products associated with the selected vendors.</p><p><strong>5. Product Tag</strong></p><p>Select specific product tags.</p><p>The size chart will be displayed on products containing the selected tags.</p><p><strong>6. All Products</strong></p><p>Select this condition to display the size chart across all products.</p><h3 id="_2-7-matching-conditions-any-vs-all" tabindex="-1">2.7 Matching Conditions: ANY vs ALL <a class="header-anchor" href="#_2-7-matching-conditions-any-vs-all" aria-label="Permalink to &quot;2.7 Matching Conditions: ANY vs ALL&quot;">​</a></h3><p>The Admin can also decide how multiple matching conditions should work.</p><p><strong>Products Matching ANY Of The Conditions</strong></p><p>When this option is selected, a product only needs to satisfy at least one of the configured conditions for the size chart to appear.</p><p>For example, if the Admin selects a particular collection and a product tag, the size chart will appear when the product matches either condition.</p><p><strong>Products Matching ALL Of The Conditions</strong></p><p>When this option is selected, a product must satisfy all the configured conditions before the size chart is displayed.</p><p>For example, if the Admin selects a collection and a product tag, the product must belong to that collection and have the specified tag.</p><p>This gives the Admin greater flexibility in controlling where size charts appear.</p><h3 id="_2-8-visual-content" tabindex="-1">2.8 Visual Content <a class="header-anchor" href="#_2-8-visual-content" aria-label="Permalink to &quot;2.8 Visual Content&quot;">​</a></h3><p>The Admin can upload an image under the Visual Content section.</p><p>Supported image formats:</p><ul><li>JPG</li><li>PNG</li><li>WEBP</li></ul><p><strong>Maximum image size:</strong> 15 MB.</p><p>This image can be used to provide additional visual information related to the size chart.</p><p>Once all the required information has been configured, save the size chart.</p><h2 id="_3-manage-size-charts-created-by-sellers" tabindex="-1">3. Manage Size Charts Created by Sellers <a class="header-anchor" href="#_3-manage-size-charts-created-by-sellers" aria-label="Permalink to &quot;3. Manage Size Charts Created by Sellers&quot;">​</a></h2><p>The Admin can also monitor and manage size charts created by Sellers.</p><p>Navigate to:</p><p><strong>Multivendor Marketplace Admin Panel &gt; Products &gt; Size Chart</strong></p><p>The listing displays size charts created by both the Admin and Sellers.</p><p>Under the Chart For column, the Admin can identify whether a size chart was created by the Admin or by a Seller.</p><p>Additionally, the Admin can click the three-dot menu to check which Seller created a particular size chart.</p><p>The Admin also has the following management permissions:</p><ul><li>View Seller-created size charts.</li><li>Edit Seller-created size charts.</li><li>Delete Seller-created size charts.</li></ul><p>This allows the Admin to maintain control over the size charts available across the marketplace.</p><h2 id="_4-seller-end-configuration" tabindex="-1">4. Seller End Configuration <a class="header-anchor" href="#_4-seller-end-configuration" aria-label="Permalink to &quot;4. Seller End Configuration&quot;">​</a></h2><p>The Size Chart Feature App also allows Sellers to create and manage their own size charts directly from their Seller Panels.</p><p>To access this functionality, Sellers need to navigate to:</p><p><strong>Seller Panel &gt; Products &gt; Size Chart</strong></p>',74),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sellersizechart.webp",alt:"Seller Size Chart Listing",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sellersizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),t('<p>Here, Sellers can:</p><ul><li>View size charts created by the Admin.</li><li>View their own created size charts.</li><li>Create new size charts.</li><li>Edit and delete their own size charts.</li></ul><h3 id="_4-1-add-a-size-chart-as-a-seller" tabindex="-1">4.1 Add a Size Chart as a Seller <a class="header-anchor" href="#_4-1-add-a-size-chart-as-a-seller" aria-label="Permalink to &quot;4.1 Add a Size Chart as a Seller&quot;">​</a></h3><p>To create a new size chart, the Seller needs to click on <strong>Add Size Chart</strong>.</p><p>The Seller will get the same size chart creation form available to the Admin.</p><p>Sellers can configure:</p><ul><li>Chart Name</li><li>Measurement Units</li><li>Measurements</li><li>How to Measure Instructions</li><li>Notes</li><li>Find My Size</li><li>Matching Logic</li><li>Visual Content</li></ul><p>The process of creating a size chart is the same as the Admin-side process explained above.</p><p><strong>Important Seller Permissions:</strong></p><ul><li>Sellers can create their own size charts.</li><li>Sellers can edit and delete only the size charts they have created.</li><li>Sellers cannot edit or delete size charts created by the Admin.</li><li>Sellers can apply matching conditions only to their own products.</li></ul><p>This ensures that Sellers can independently manage size information for their products while the Admin retains control over marketplace-level size charts.</p><h2 id="_5-add-the-size-chart-extension-to-the-shopify-product-page" tabindex="-1">5. Add the Size Chart Extension to the Shopify Product Page <a class="header-anchor" href="#_5-add-the-size-chart-extension-to-the-shopify-product-page" aria-label="Permalink to &quot;5. Add the Size Chart Extension to the Shopify Product Page&quot;">​</a></h2><p>After creating and assigning size charts, the Admin needs to add the Size Chart app block to the Shopify product page.</p><p>Follow these steps:</p><ol><li>Open your Shopify Admin Panel.</li><li>Navigate to Sales Channels &gt; Online Store.</li><li>Click Edit Theme.</li><li>Select the Products template.</li><li>Open the Default Product template.</li><li>From the template editor, click Add Block.</li><li>Navigate to the Apps section.</li><li>Select Product Size Chart.</li><li>Drag and drop the block to position it wherever you want the size chart option to appear on the product page.</li><li>Save the theme changes.</li></ol><p>Once the extension is added, the size chart option will be available on the product page for products that match the configured conditions.</p>',16),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/editsizechart.webp",alt:"Add Size Chart Block to Shopify Product Page",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/editsizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/extensionsizechart.webp",alt:"Position Size Chart Block",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/extensionsizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("h2",{id:"_6-frontend-display",tabindex:"-1"},[n("6. Frontend Display "),e("a",{class:"header-anchor",href:"#_6-frontend-display","aria-label":'Permalink to "6. Frontend Display"'},"​")],-1),e("p",null,"Once the size chart has been created, assigned to products, and the app block has been added to the Shopify theme, customers can view the size chart directly on the product page.",-1),e("p",null,[n("When customers visit a product that matches the configured conditions, they will see the "),e("strong",null,"View Size Chart"),n(" option.")],-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/viewfrontsizechart.webp",alt:"View Size Chart on Product Page",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/viewfrontsizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("p",null,"By clicking this option, customers can access the size chart and view:",-1),e("ul",null,[e("li",null,"Available sizes and their measurements."),e("li",null,"Measurement instructions."),e("li",null,"Additional notes provided by the Admin or Seller."),e("li",null,"Visual content uploaded with the size chart."),e("li",null,"Find My Size functionality, if configured.")],-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartdisplay.webp",alt:"Size Chart Details",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartdisplay.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("h3",{id:"find-my-size-on-the-frontend",tabindex:"-1"},[n("Find My Size on the Frontend "),e("a",{class:"header-anchor",href:"#find-my-size-on-the-frontend","aria-label":'Permalink to "Find My Size on the Frontend"'},"​")],-1),e("p",null,"If the Admin or Seller has configured the Find My Size section, customers can enter their height and weight to receive a suitable size recommendation.",-1),e("p",null,"This helps customers make more informed purchasing decisions without having to manually compare every measurement.",-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/findmysizechart.webp",alt:"Find My Size on Product Page",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/findmysizechart.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("h2",{id:"_7-translate-size-chart-labels",tabindex:"-1"},[n("7. Translate Size Chart Labels "),e("a",{class:"header-anchor",href:"#_7-translate-size-chart-labels","aria-label":'Permalink to "7. Translate Size Chart Labels"'},"​")],-1),e("p",null,"The Size Chart Feature App also supports label customization through the marketplace translation settings.",-1),e("p",null,"To customize the labels, navigate to:",-1),e("p",null,[e("strong",null,"Multivendor Marketplace Admin Panel > Translation > Size Chart Label")],-1),e("p",null,[e("img",{src:"https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartlabel.webp",alt:"Translate Size Chart Labels",style:{cursor:"zoom-in","max-width":"100%"},onclick:`
        const existing = document.getElementById('wk-image-overlay');
        if(existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'wk-image-overlay';

        overlay.style.cssText = \`
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.88);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:99999;
          padding:20px;
          cursor:zoom-out;
          overflow:hidden;
          backdrop-filter: blur(3px);
        \`;

        // 🔹 CLOSE BUTTON
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '&times;';

        closeBtn.style.cssText = \`
          position:absolute;
          top:20px;
          right:25px;
          color:#fff;
          font-size:42px;
          font-weight:bold;
          cursor:pointer;
          z-index:100000;
          line-height:1;
          user-select:none;
        \`;

        closeBtn.onclick = () => {
          overlay.remove();
        };

        const img = document.createElement('img');
        img.src = "https://cdnblog.webkul.com/blog/wp-content/uploads/2026/12/sizechartlabel.webp";

        img.style.cssText = \`
          max-width:95%;
          max-height:95%;
          border-radius:12px;
          transition:transform .15s ease;
          cursor:zoom-in;
          will-change:transform;
          user-select:none;
        \`;

        let scale = 1;

        // scroll zoom
        overlay.onwheel = (e) => {
          e.preventDefault();

          scale += e.deltaY * -0.001;
          scale = Math.min(Math.max(1, scale), 5);

          img.style.transform = 'scale(' + scale + ')';
        };

        // double click zoom
        img.ondblclick = () => {
          scale = scale === 1 ? 2 : 1;
          img.style.transform = 'scale(' + scale + ')';
        };

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);

        document.body.appendChild(overlay);

        // close overlay
        overlay.onclick = (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        };

        // esc close
        document.onkeydown = (e) => {
          if (e.key === 'Escape') {
            overlay.remove();
          }
        };
      `})],-1),e("p",null,"From here, the Admin can modify the available Size Chart labels according to their preferred language.",-1),e("p",null,"This allows merchants to provide a more localized and user-friendly shopping experience for their customers.",-1),e("h3",{id:"schedule-demo",tabindex:"-1"},[n("SCHEDULE DEMO "),e("a",{class:"header-anchor",href:"#schedule-demo","aria-label":'Permalink to "SCHEDULE DEMO"'},"​")],-1),e("p",null,[e("a",{href:"https://egsma.io/shopify-multivendor-marketplace/",target:"_blank",rel:"noreferrer"},"Click here to Schedule the demo of Multivendor marketplace App for Shopify ")],-1)])])}const y=i(r,[["render",s]]);export{g as __pageData,y as default};
