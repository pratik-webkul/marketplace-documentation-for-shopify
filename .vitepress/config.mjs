import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
const site = defineConfig({
  base : '/',
  scrollOffset: 160,
  srcExclude: ['AGENTS.md', '.agents/**'],
  lang: 'en',
  title: 'Multivendor Marketplace For Shopify',
  description: 'This is the documentation regading webkul multivendor marketplace for shopify',
markdown: {
  config(md) {
    md.core.ruler.push('guide-reading-time', state => {
      const heading = state.tokens.findIndex(t => t.type === 'heading_close' && t.level === 0)
      if (heading < 0) return

      const words = state.tokens.reduce((count, token) => {
        if (token.type !== 'inline') return count
        const text = token.children
          .filter(t => t.type === 'text' || t.type === 'code_inline')
          .map(t => t.content).join(' ')
        return count + (text.match(/\S+/g)?.length || 0)
      }, 0)
      const progress = new state.Token('html_block', '', 0)
      progress.content = `<ReadingProgress minutes="${Math.max(1, Math.ceil(words / 200))}" />\n`
      state.tokens.splice(heading + 1, 0, progress)
    })

    // 🔹 NORMAL IMAGE SUPPORT ![img](url)
    const defaultImage =
      md.renderer.rules.image ||
      function (tokens, idx, options, env, self) {
        return self.renderToken(tokens, idx, options)
      }

    md.renderer.rules.image = function (tokens, idx, options, env, self) {

      const token = tokens[idx]
      // Keep the first screenshot eager for guides that open with an image.
      if (env.hasGuideImage) token.attrSet('loading', 'lazy')
      env.hasGuideImage = true

      if (tokens[idx - 1]?.type !== 'link_open') {
        token.attrSet('tabindex', '0')
        token.attrSet('role', 'button')
        token.attrSet('aria-label', 'Zoom image: ' + (token.content || 'Screenshot'))
      }
      return defaultImage(tokens, idx, options, env, self)
    }
  }
},
  head: [
    ['link', { rel: 'icon', href: '/image/favicon.png' }],
    // ['script', { src: '/js/toggle-sidebar.js' }],
    ['script', { src: 'https://webkul.chatwhizz.com/chat-support/js/wk-chat-support.js'}],
    ['meta', { name: 'title', content: 'Multi-Vendor Marketplace for Shopify' }],
    ['meta', { name: 'description', content: 'Powerful Multi-Vendor Marketplace solution for Shopify store owners to convert their store into a fully functioning marketplace.' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Multi-Vendor Marketplace for Shopify' }],
    ['meta', { property: 'og:description', content: 'Powerful Multi-Vendor Marketplace solution for Shopify store owners to convert their store into a fully functioning marketplace.' }],
    ['meta', { property: 'og:image', content: 'https://webkul.com/blog/ogimage/?ogid=MTAwMDIz' }],
    ['meta', { property: 'og:url', content: 'https://marketplace-doc.webkul.com/' }],  
    
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Multi-Vendor Marketplace for Shopify' }],
    ['meta', { name: 'twitter:description', content: 'Powerful Multi-Vendor Marketplace solution for Shopify store owners to convert their store into a fully functioning marketplace.' }],
    ['meta', { name: 'twitter:image', content: 'https://webkul.com/blog/ogimage/?ogid=MTAwMDIz' }],
  ],
  themeConfig: {
    logo: {
      light: '/image/mp-black.svg',
      dark: '/image/mp-white.svg'
    },
    siteTitle: false,
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      // { text: 'Zenith Theme', link: '/zenith/introduction/' },
      { text: 'Webkul', link: 'https://webkul.com/' },
      { text: 'Get App', link: 'https://apps.shopify.com/multi-vendor-marketplace' },
      { text: 'Book a Demo', link: 'https://egsma.io/shopify-multivendor-marketplace/' },
      { text: 'Support', link: 'https://webkul.uvdesk.com/en/customer/create-ticket/' }

    ],

    sidebar: {
      '/zenith/': [
        {
          text: 'Getting Started',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/zenith/introduction/' },
            { text: 'Find login & signup URLs', link: '/zenith/introduction/seller-urls' },
            { text: 'White-label seller & API URLs', link: '/zenith/introduction/custom-domains' },
            { text: 'Set up reCAPTCHA', link: '/zenith/introduction/recaptcha' },
            { text: 'Seller pages & storefront links', link: '/zenith/introduction/storefront-links' },
            { text: 'Design login & signup pages', link: '/zenith/introduction/seller-design' },
            { text: 'Pause your plan', link: '/zenith/introduction/pause-plan' },
          ]
        },
        // {
        //   text: 'Introduction',
        //   link: '//'
        // },
        {
          text: 'Configuration',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Set up two-step authentication', link: '/zenith/configuration/2-step-auth-configuration' },
            { text: 'View marketplace analytics', link: '/zenith/configuration/analytics' },
            { text: 'Explore new marketplace settings', link: '/zenith/configuration/configuration-updates' },
            { text: 'Add custom fields for sellers, products & orders', link: '/zenith/configuration/custom-fields' },
            { text: 'Let sellers create discounts', link: '/zenith/configuration/discount-configuration' },
            { text: 'Set business email, currency & units', link: '/zenith/configuration/general-configration' },
            { text: 'Set up order invoices', link: '/zenith/configuration/invoice-configuration' },
            { text: 'Translate marketplace labels', link: '/zenith/configuration/label-translations' },
            { text: 'Set a minimum order value', link: '/zenith/configuration/minimum-purchase-amount' },
            { text: 'Set a minimum purchase quantity', link: '/zenith/configuration/minimum-purchase-quantity' },
            { text: 'Manage product approvals & permissions', link: '/zenith/configuration/product-configration' },
            { text: 'Manage seller approvals & permissions', link: '/zenith/configuration/seller-configuration' },
            { text: 'Set up the shipping calculator', link: '/zenith/configuration/shipping-calculator' },
            { text: 'How to create a custom app in your Shopify store for Multivendor', link: '/zenith/configuration/shopify-custom-apps' },
            // Add more configuration if needed 
          ]
        },
        {
          text: 'Seller',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Get started as a seller', link: '/zenith/seller/seller-guide' },
            { text: 'Customize seller profile pages', link: '/zenith/seller/seller-profile-page-settings' },
            { text: 'Send notifications to sellers', link: '/zenith/seller/seller-notification' },
            { text: 'Choose currencies for product prices', link: '/zenith/seller/seller-currencies' },
            { text: 'Add seller policies', link: '/zenith/seller/advanced-seller-policy' },
            { text: 'Customize the seller menu', link: '/zenith/seller/seller-navigation' },
            { text: 'Set seller terms & conditions', link: '/zenith/seller/seller-terms-and-conditions' },
            { text: 'Customize the seller login URL', link: '/zenith/seller/seller-URL-customisation' }
            // { text: 'Seller Updates', link: '/zenith/seller/seller-updates' } 

          ]
        },
        {
          text: 'Product',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Add products manually', link: '/zenith/products/add-products' },
            { text: 'Import products from a CSV file', link: '/zenith/products/add-products-via-CSV' },
            { text: 'Store digital files on Amazon S3', link: '/zenith/products/amazon-s3-setup' },
            { text: 'Import Shopify products & assign sellers', link: '/zenith/products/import-products' },
            { text: 'Sell digital products', link: '/zenith/products/digital-products' },
            { text: 'Link directory listings to checkout pages', link: '/zenith/products/directory-listing' },
            { text: 'Sync collections from Shopify', link: '/zenith/products/collection-sync' },
            { text: 'Create multilevel collections', link: '/zenith/products/multilevel-collection' },
            { text: 'Add product policies', link: '/zenith/products/product-policy' },
            { text: 'Sync product edits with Shopify (Dual Sync)', link: '/zenith/products/dual-sync' },
            { text: 'Set product transaction fees', link: '/zenith/products/transaction-charges' },
            { text: 'Set handling & transaction fees', link: '/zenith/products/handling-and-transaction-charges' },
            // { text: 'Products updates', link: '/zenith/products/products-updates' },
          ]
        },
        {
          text: 'Order',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Fulfill orders', link: '/zenith/order/order-fulfillment' },
            { text: 'Fulfill part of an order', link: '/zenith/order/partial-fulfillment' },
            { text: 'Update order preparation status', link: '/zenith/order/order-prepare-status' },
            { text: 'Check orders for fraud risk', link: '/zenith/order/fraud-analysis' },

          ]
        },
        {
          text: 'Commission', 
          collapsible: true, 
          collapsed: true,
          items: [
              { text: 'How marketplace commission works', link: '/zenith/commission/overview' },
              {text:'Choose how to calculate commission',link:'/zenith/commission/commission-type'}
          ]
        },
        {
          text: 'Payment Flow',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Track earnings & pay sellers', link: '/zenith/payment/seller-payment' },
            { text: 'Split payments with Stripe Connect', link: '/zenith/payment/stripe' },
            { text: 'Automate payouts with Stripe Transfer', link: '/zenith/payment/stripe-transfer' },
            { text: 'Set up Stripe checkout & webhooks', link: '/zenith/payment/stripe-configuration' },
            { text: 'Automate seller payouts with PayPal', link: '/zenith/payment/paypal' },
            { text: 'Pay sellers with RazorpayX', link: '/zenith/payment/razorpayx' },
            { text: 'Route payments with Mollie Connect', link: '/zenith/payment/mollie-connect' },
            { text: 'Pay sellers via Network International', link: '/zenith/payment/network-payout' },
            { text: 'Set fees & deductions for seller payouts', link: '/zenith/payment/seller-payment-configuration' },
            { text: 'Choose how sellers pay for memberships', link: '/zenith/payment/seller-membership-payment-methods' }

            // Add more payment-related links here if needed
          ]
        },
        {
          text:' Mail Configuration',
          collapsible: true,
          collapsed: true,
          items: [
              {text:'Send marketplace emails via SMTP',link:'/zenith/mail-configuration/mail-smtp'},
              {text:'Set up Gmail SMTP with Google OAuth',link:'/zenith/mail-configuration/google-oauth-smtp'}
            
          ]
        },
        {
          text: 'Upgraded Features',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Manage failed deliveries, returns & draft orders',
              link: '/zenith/upgraded-features/upgraded-features'
            }
          ]
        },
        {
          text: 'Featured app',
          collapsible: true,
          collapsed: true,
          items: 
          [
          { text: 'Explore & enable featured apps', link: '/zenith/featured-app/overview' },
            {
              text: 'Shipping',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Set up AirSpeed shipping', link: '/zenith/featured-app/shipping/air-speed-shipping' },
                { text: 'Set up Australia Post shipping', link: '/zenith/featured-app/shipping/australia-post-shipping' },
                { text: 'Set up Blue Dart shipping', link: '/zenith/featured-app/shipping/bluedart' },
                { text: 'Set up Bring shipping', link: '/zenith/featured-app/shipping/bring-shipping' },
                { text: 'Set up Canada Post shipping', link: '/zenith/featured-app/shipping/canada-post-shipping' },
                { text: 'Set up Delhivery shipping', link: '/zenith/featured-app/shipping/delhivery' },
                { text: 'Set up DHL Express shipping', link: '/zenith/featured-app/shipping/dhl-express' },
                { text: 'Set up EasyPost shipping', link: '/zenith/featured-app/shipping/easypost-shipping' },
                { text: 'Set up Easyship shipping', link: '/zenith/featured-app/shipping/easyship' },
                { text: 'Set up Ecom Express shipping', link: '/zenith/featured-app/shipping/ecom-express-shipping' },
                { text: 'Set up Envia shipping', link: '/zenith/featured-app/shipping/envia-shipping' },
                { text: 'Set up FedEx shipping', link: '/zenith/featured-app/shipping/fedex-shipping' },
                { text: 'Set up Japanese shipping', link: '/zenith/featured-app/shipping/japanese-shipping' },
                { text: 'Set up J&T Express shipping', link: '/zenith/featured-app/shipping/j&texpress-shipping' },
                // { text: 'Marketplace shipping', link: '/zenith/featured-app/shipping/marketplace-shipping' },
                { text: 'Set up PostNL shipping', link: '/zenith/featured-app/shipping/postnl' },
                { text: 'Set up Sendle shipping', link: '/zenith/featured-app/shipping/sendle-shipping' },
                { text: 'Set up ShipEntegra shipping', link: '/zenith/featured-app/shipping/shipentegra-shipping' },
                { text: 'Set up Shipmondo shipping', link: '/zenith/featured-app/shipping/shipmondo' },
                { text: 'Set up Shiprocket shipping', link: '/zenith/featured-app/shipping/shiprocket-shipping' },
                { text: 'Set up ShipStation shipping', link: '/zenith/featured-app/shipping/shipstation' },
                { text: 'Set up Shippit shipping', link: '/zenith/featured-app/shipping/shippit-shipping' },
                { text: 'Set up Sbeedy shipping', link: '/zenith/featured-app/shipping/sbeedy-shipping' },
                { text: 'Offer in-store pickup', link: '/zenith/featured-app/shipping/store-pickup' },
                { text: 'Set up Swiss Post shipping', link: '/zenith/featured-app/shipping/swisspost-shipping' },
                { text: 'Set up UPS shipping', link: '/zenith/featured-app/shipping/ups-shipping' },
                // { text: 'USPS shipping', link: '/zenith/featured-app/shipping/usps-shipping' },
                { text: 'Set up Vamaship shipping', link: '/zenith/featured-app/shipping/vamaship' }
              ]
            },
            {
              text: 'Connector',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Connect Amazon to your marketplace', link: '/zenith/featured-app/connector/amazon-connector' },
                { text: 'Connect BigCommerce to your marketplace', link: '/zenith/featured-app/connector/bigcommerce-connector' },
                { text: 'Connect Dytel POS to your marketplace', link: '/zenith/featured-app/connector/dytel-pos-connector' },
                { text: 'Connect Linnworks to your marketplace', link: '/zenith/featured-app/connector/linnworks-connector' },
                { text: 'Connect a seller’s Shopify store', link: '/zenith/featured-app/connector/seller-shopify-store-connector' },
                { text: 'Connect eBay to your marketplace', link: '/zenith/featured-app/connector/shopify-ebay-connector' },
                { text: 'Connect Etsy to your marketplace', link: '/zenith/featured-app/connector/shopify-etsy-connector' },
                { text: 'Connect Magento to your marketplace', link: '/zenith/featured-app/connector/shopify-magento-connector' },
                { text: 'Connect PrestaShop to your marketplace', link: '/zenith/featured-app/connector/shopify-prestashop-connector' },
                { text: 'Connect SooPOS to your marketplace', link: '/zenith/featured-app/connector/soopos-connector' },
                { text: 'Connect Squarespace to your marketplace', link: '/zenith/featured-app/connector/squarespace-connector' },
                { text: 'Connect SquareUp to your marketplace', link: '/zenith/featured-app/connector/squareup-connector' },
                { text: 'Connect a subscription app for sellers', link: '/zenith/featured-app/connector/subscription-app-connector' },
                { text: 'Connect WooCommerce to your marketplace', link: '/zenith/featured-app/connector/woocommerce-connector' }
              ]
            },
            {
              text: 'Seller add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Set up affiliate & referral donations', link: '/zenith/featured-app/seller-add-ons/affiliate-referral-seller' },
                { text: 'Let customers ask sellers questions', link: '/zenith/featured-app/seller-add-ons/ask-a-question' },
                { text: 'Set up email marketing', link: '/zenith/featured-app/seller-add-ons/email-marketing' },
                { text: 'Create dynamic print-on-demand mockups', link: '/zenith/featured-app/seller-add-ons/print-on-demand-dynamic-mockups' },
                { text: 'Enable the seller web app (PWA)', link: '/zenith/featured-app/seller-add-ons/pwa' },
                { text: 'Add seller & customer badges', link: '/zenith/featured-app/seller-add-ons/seller-and-customer-badge' },
                { text: 'Enable chat between sellers & buyers', link: '/zenith/featured-app/seller-add-ons/seller-buyer-chat' },
                { text: 'Verify seller identity with KYC', link: '/zenith/featured-app/seller-add-ons/seller-KYC' },
                { text: 'Create seller membership plans', link: '/zenith/featured-app/seller-add-ons/seller-membership' },
                { text: 'Organize sellers with tags & categories', link: '/zenith/featured-app/seller-add-ons/seller-tags-and-categories' },
                { text: 'Set seller store opening hours', link: '/zenith/featured-app/seller-add-ons/seller-time-slot-management' },
                { text: 'Enable vacation mode for sellers', link: '/zenith/featured-app/seller-add-ons/seller-vacation-app' },
                { text: 'Let sellers sign in with social media', link: '/zenith/featured-app/seller-add-ons/social-media-login' },
                // { text: 'Social network tabs', link: '/zenith/featured-app/seller-add-ons/social-network-tabs' },
                { text: 'Connect WhatsApp to your marketplace', link: '/zenith/featured-app/seller-add-ons/whatsapp-integration' }
              ]
            },
            {
              text: 'Marketplace product add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Let artists design products', link: '/zenith/featured-app/marketplace-product-add-ons/artist-product-design' },
                { text: 'Create bookable products', link: '/zenith/featured-app/marketplace-product-add-ons/booking-product' },
                { text: 'Launch crowdfunding campaigns', link: '/zenith/featured-app/marketplace-product-add-ons/crowdfunding' },
                { text: 'Add custom product options', link: '/zenith/featured-app/marketplace-product-add-ons/custom-options' },
                { text: 'Schedule daily deals', link: '/zenith/featured-app/marketplace-product-add-ons/daily-deals' },
                { text: 'Assign & track deliveries with Delivery Boy', link: '/zenith/featured-app/marketplace-product-add-ons/delivery-boy-integration' },
                { text: 'Set up delivery time slots', link: '/zenith/featured-app/marketplace-product-add-ons/delivery-slot-management' },
                { text: 'Collect e-signatures', link: '/zenith/featured-app/marketplace-product-add-ons/e-signature' },
                { text: 'Let buyers save favorite products & sellers', link: '/zenith/featured-app/marketplace-product-add-ons/favorite-product-seller' },
                { text: 'Let multiple sellers list a global product', link: '/zenith/featured-app/marketplace-product-add-ons/global-product' },
                { text: 'Manage stock for global products', link: '/zenith/featured-app/marketplace-product-add-ons/global-product-stock' },
                { text: 'Set up Indian GST', link: '/zenith/featured-app/marketplace-product-add-ons/indian-gst' },
                { text: 'Sell products with live commerce', link: '/zenith/featured-app/marketplace-product-add-ons/live-commerce' },
                { text: 'Let buyers make offers', link: '/zenith/featured-app/marketplace-product-add-ons/make-an-offer' },
                { text: 'Sell products in packs', link: '/zenith/featured-app/marketplace-product-add-ons/pack-product-integration' },
                { text: 'Let buyers pay what they want', link: '/zenith/featured-app/marketplace-product-add-ons/pay-what-you-want' },
                { text: 'Accept product preorders', link: '/zenith/featured-app/marketplace-product-add-ons/preorder-integration' },
                { text: 'Let sellers run product auctions', link: '/zenith/featured-app/marketplace-product-add-ons/product-auction-for-seller' },
                { text: 'Set product expiry dates', link: '/zenith/featured-app/marketplace-product-add-ons/product-expiry' },
                { text: 'Add products in bulk with Product Feed', link: '/zenith/featured-app/marketplace-product-add-ons/product-feed' },
                { text: 'Collect product reviews', link: '/zenith/featured-app/marketplace-product-add-ons/product-review' },
                { text: 'Add product size charts', link: '/zenith/featured-app/marketplace-product-add-ons/size-chart' },
                { text: 'Set prices by customer tag & quantity (Slot Pricing)', link: '/zenith/featured-app/marketplace-product-add-ons/slot-pricing' },
                { text: 'Promote sponsored products', link: '/zenith/featured-app/marketplace-product-add-ons/sponsored-product' },
                { text: 'Manage product stock', link: '/zenith/featured-app/marketplace-product-add-ons/stock-management' }
              ]
            },
            {
              text: 'Marketplace other add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Generate product descriptions with ChatGPT', link: '/zenith/featured-app/marketplace-other-add-ons/chat-gpt' },
                { text: 'Set up group purchases with Easy Group Buy', link: '/zenith/featured-app/marketplace-other-add-ons/easy-group-buy' },
                { text: 'Set up an influencer marketplace', link: '/zenith/featured-app/marketplace-other-add-ons/influencer-marketplace' },
                { text: 'Help buyers find pickup stores', link: '/zenith/featured-app/marketplace-other-add-ons/locate-your-pickup-store' },
                { text: 'Show customer content on product pages (UGC)', link: '/zenith/featured-app/marketplace-other-add-ons/marketplace-ugc' },
                // { text: 'Multivendor database backup', link: '/zenith/featured-app/marketplace-other-add-ons/multivendor-database-backup' },
                { text: 'Publish seller blog posts', link: '/zenith/featured-app/marketplace-other-add-ons/seller-blog' },
                { text: 'Sell subscriptions with Stripe Connect', link: '/zenith/featured-app/marketplace-other-add-ons/subscription-product-with-stripe-connect' },
                { text: 'Add watermarks to product images', link: '/zenith/featured-app/marketplace-other-add-ons/watermark' }
              ]
            },
            {
              text:'Marketplace Miscellaneous Add-ons',
              collapsible: true,
              collapsed: true,
              items:[
                { text: 'Manage admin staff permissions', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/admin-staff' },
                { text: 'Manage customer order returns & refunds', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/customer-order-management' },
                { text: 'Enable location filters with Hyperlocal', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/hyperlocal-marketplace' },
                { text: 'Track inventory across locations', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multi-location-inventory' },
                { text: 'Offer pickup at multiple inventory locations', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multi-location-inventory-store-pickup' },
                { text: 'Set up Multivendor API access', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multivendor-api' },
                { text: 'Offer shipping insurance with Route', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/route-insurance' },
                { text: 'Manage seller staff permissions', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/seller-staff' },
                { text: 'Set up SMS alerts', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/sms-alert' },
                { text: 'Split the cart by seller', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/split-cart' },
                { text: 'Translate your marketplace with Weglot', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/weglot-translation' },
                { text: 'Sync seller details with Zoho', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/zoho-integration' }
              ]
            }
          ]
        },
        {
          text:' Marketplace shipping',
          collapsible: true,
          collapsed: true,
          items: [
          {text:'Set up marketplace shipping',link:'/zenith/marketplace-shipping/marketplace-shipping'},
          {text:'Set shipping rates by country',link:'/zenith/marketplace-shipping/country-wise-shipping'},
          {text:'Create multiple shipping methods for sellers',link:'/zenith/marketplace-shipping/multiple-shipping'},
          {text:'Set shipping rates by postcode',link:'/zenith/marketplace-shipping/postcode-shipping'},
          {text:'Set shipping rates by zone',link:'/zenith/marketplace-shipping/zone-wise-shipping'},
          ]
        },
        {
          text: 'Whitelisted IPs',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Find marketplace IP addresses to whitelist',
              link: '/zenith/whitelisted-IPs/whitelisted-IPs'
            }
          ]
        },
        {
          text: 'Key rotation',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'Rotate the Seller Shopify Store Connector secret', link: '/zenith/shopify-app-credentials-rotation/add-shopify-app-credentials-rotation' },
            { text: 'Rotate the PayPal Payout secret', link: '/zenith/key-rotation/paypal-payout' },
            { text: 'Rotate RazorpayX API keys', link: '/zenith/key-rotation/razorpayx' },
            { text: 'Rotate the Stripe secret key', link: '/zenith/key-rotation/stripe' },
            { text: 'Rotate the SMTP password', link: '/zenith/key-rotation/smtp' }
          ]
        },
        {
          text: 'Distributed Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Assign orders in a distributed marketplace',
              link: '/zenith/distributed-marketplace/distributed-marketplace'
            }
          ]
        },
        {
          text: 'Hyperlocal Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'How a hyperlocal marketplace works',
              link: '/zenith/hyperlocal-marketplace/hyperlocal-marketplace'
            }
          ]
        },
        {
          text: 'Digital Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Sell e-books from multiple sellers',
              link: '/zenith/digital-marketplace/e-book-marketplace'
            },
            {
              text: 'Sell music from multiple sellers',
              link: '/zenith/digital-marketplace/music-marketplace'
            }
          ]
        },
        {
          text: 'B2B Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Set up B2B pricing for business buyers',
              link: '/zenith/B2B-marketplace/B2B-marketplace'
            }
          ]
        },
        {
          text: 'C2C Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'How customer-to-customer selling works (C2C)',
              link: '/zenith/C2C-marketplace/C2C-marketplace'
            }
          ]
        },
        {
          text: 'Auction Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'How an auction marketplace works',
              link: '/zenith/auction-marketplace/auction-marketplace'
            }
          ]
        },
        {
          text: 'Service-Based Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Offer appointments & bookings',
              link: '/zenith/service-based-marketplace/appointment-&-booking-marketplace'
            },
            {
              text: 'How a rental marketplace works',
              link: '/zenith/service-based-marketplace/rental-marketplace'
            },
            {
              text: 'Sell services through your marketplace',
              link: '/zenith/service-based-marketplace/service-marketplace'
            }                        
          ]
        },

        // {
        //   text: 'Booking Product',
        //   collapsible: true,
        //   collapsed: false,
        //   items: [
        //     {
        //       text: 'Booking Product',
        //       link: '/zenith/Booking Product/BOOKING PRODUCT'
        //     }
        //   ]
        // },
        // {
        //   text: 'Dynamic Mockups',
        //   collapsible: true,
        //   collapsed: false,
        //   items: [
        //     {
        //       text: 'Dynamic Mockups',
        //       link: '/zenith/Dynamic Mockups/PRINT-ON-DEMAND - DYNAMIC MOCKUPS'
        //     }
        //   ]
        // },
        {
          text: 'Crowdfunding Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Compare crowdfunding models',
              link: '/zenith/crowdfunding-marketplace/crowdfunding-marketplace'
            }
          ]
        },
        {
          text: 'Freelancing Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'How a freelancing marketplace works',
              link: '/zenith/freelancing-marketplace/freelancing-marketplace'
            }
          ]
        },
        {
          text: 'Creator & Print-on-Demand Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Create a marketplace for artists',
              link: '/zenith/creator-&-print-on-demand-marketplace/artist-marketplace'
            },
            {
              text: 'Build a print-on-demand marketplace',
              link: '/zenith/creator-&-print-on-demand-marketplace/print-on-demand-marketplace'
            }
          ]
        },
        {
          text: 'Digital Storage',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Check which files use digital storage',
              link: '/zenith/digital-storage/digital-storage'
            }
          ]
        },
        // Merged into Getting Started → Pause your plan. Keep the original route for bookmarks.
        // {
        //   text: 'Subscription Pause',
        //   collapsible: true,
        //   collapsed: true,
        //   items: [
        //     {
        //       text: 'Subscription Pause',
        //       link: '/zenith/subscription-plan/subscription-plan'
        //     }
        //   ]
        // },
        // {
        //   text: 'Ask a Question',
        //   collapsible: true,
        //   collapsed: false,
        //   items: [
        //     {
        //       text: 'Ask a Question',
        //       link: '/zenith/ask-a-question/ask-a-question'
        //     }
        //   ]
        // },
      ],
    },
    
    search: {
      provider: 'local'
    }
  }
})

// Keep bookmarked legacy pages reachable without advertising disabled sections.
function sources(items) {
  return items.flatMap(({ link, items = [] }) => [
    ...(link ? [link.slice(1).replace(/\/$/, '/index') + '.md'] : []),
    ...sources(items)
  ])
}
const active = new Set(sources(site.themeConfig.sidebar['/zenith/']))
site.themeConfig.search.options = {
  _render(src, env, md) {
    if (!active.has(env.relativePath)) return ''
    const html = md.render(src, env)
    return env.frontmatter?.search === false ? '' : html
  }
}

export default site
