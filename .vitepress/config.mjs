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
            { text: 'See what’s new in marketplace settings', link: '/zenith/configuration/configuration-updates' },
            { text: 'Add custom fields for sellers, products & orders', link: '/zenith/configuration/custom-fields' },
            { text: 'Let sellers create discounts', link: '/zenith/configuration/discount-configuration' },
            { text: 'Set business email, currency & units', link: '/zenith/configuration/general-configration' },
            { text: 'Set up order invoices', link: '/zenith/configuration/invoice-configuration' },
            { text: 'Translate marketplace labels', link: '/zenith/configuration/label-translations' },
            { text: 'Set a minimum order amount', link: '/zenith/configuration/minimum-purchase-amount' },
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
            { text: 'Add products', link: '/zenith/products/add-products' },
            { text: 'Add products via CSV', link: '/zenith/products/add-products-via-CSV' },
            { text: 'Store digital files on Amazon S3', link: '/zenith/products/amazon-s3-setup' },
            { text: 'Import Shopify products & assign sellers', link: '/zenith/products/import-products' },
            { text: 'Sell digital products', link: '/zenith/products/digital-products' },
            { text: 'Link directory listings to checkout pages', link: '/zenith/products/directory-listing' },
            { text: 'Sync collections from Shopify', link: '/zenith/products/collection-sync' },
            { text: 'Create multilevel collections', link: '/zenith/products/multilevel-collection' },
            { text: 'Add product policies', link: '/zenith/products/product-policy' },
            { text: 'Sync product edits with Shopify (Dual Sync)', link: '/zenith/products/dual-sync' },
            { text: 'Set transaction fees', link: '/zenith/products/transaction-charges' },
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
              text: 'Upgraded Features',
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
          { text: 'Overview', link: '/zenith/featured-app/overview' },
            {
              text: 'Shipping',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Air speed shipping', link: '/zenith/featured-app/shipping/air-speed-shipping' },
                { text: 'Australia post shipping', link: '/zenith/featured-app/shipping/australia-post-shipping' },
                { text: 'Bluedart', link: '/zenith/featured-app/shipping/bluedart' },
                { text: 'Bring shipping', link: '/zenith/featured-app/shipping/bring-shipping' },
                { text: 'Canada post shipping', link: '/zenith/featured-app/shipping/canada-post-shipping' },
                { text: 'Delhivery', link: '/zenith/featured-app/shipping/delhivery' },
                { text: 'DHL express', link: '/zenith/featured-app/shipping/dhl-express' },
                { text: 'EasyPost shipping', link: '/zenith/featured-app/shipping/easypost-shipping' },
                { text: 'Easyship', link: '/zenith/featured-app/shipping/easyship' },
                { text: 'Ecom express shipping', link: '/zenith/featured-app/shipping/ecom-express-shipping' },
                { text: 'Envia shipping', link: '/zenith/featured-app/shipping/envia-shipping' },
                { text: 'FedEx shipping', link: '/zenith/featured-app/shipping/fedex-shipping' },
                { text: 'Japanese shipping', link: '/zenith/featured-app/shipping/japanese-shipping' },
                { text: 'J&TExpress shipping', link: '/zenith/featured-app/shipping/j&texpress-shipping' },
                // { text: 'Marketplace shipping', link: '/zenith/featured-app/shipping/marketplace-shipping' },
                { text: 'PostNL', link: '/zenith/featured-app/shipping/postnl' },
                { text: 'Sendle shipping', link: '/zenith/featured-app/shipping/sendle-shipping' },
                { text: 'Shipentegra shipping', link: '/zenith/featured-app/shipping/shipentegra-shipping' },
                { text: 'Shipmondo', link: '/zenith/featured-app/shipping/shipmondo' },
                { text: 'Shiprocket shipping', link: '/zenith/featured-app/shipping/shiprocket-shipping' },
                { text: 'Shipstation', link: '/zenith/featured-app/shipping/shipstation' },
                { text: 'Shippit shipping', link: '/zenith/featured-app/shipping/shippit-shipping' },
                { text: 'Sbeedy shipping', link: '/zenith/featured-app/shipping/sbeedy-shipping' },
                { text: 'Store pickup', link: '/zenith/featured-app/shipping/store-pickup' },
                { text: 'SwissPost shipping', link: '/zenith/featured-app/shipping/swisspost-shipping' },
                { text: 'UPS shipping', link: '/zenith/featured-app/shipping/ups-shipping' },
                // { text: 'USPS shipping', link: '/zenith/featured-app/shipping/usps-shipping' },
                { text: 'Vamaship', link: '/zenith/featured-app/shipping/vamaship' }
              ]
            },
            {
              text: 'Connector',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Amazon connector', link: '/zenith/featured-app/connector/amazon-connector' },
                { text: 'BigCommerce connector', link: '/zenith/featured-app/connector/bigcommerce-connector' },
                { text: 'Dytel POS connector', link: '/zenith/featured-app/connector/dytel-pos-connector' },
                { text: 'Linnworks connector', link: '/zenith/featured-app/connector/linnworks-connector' },
                { text: 'Seller Shopify store connector', link: '/zenith/featured-app/connector/seller-shopify-store-connector' },
                { text: 'Shopify eBay connector', link: '/zenith/featured-app/connector/shopify-ebay-connector' },
                { text: 'Shopify Etsy connector', link: '/zenith/featured-app/connector/shopify-etsy-connector' },
                { text: 'Shopify Magento connector', link: '/zenith/featured-app/connector/shopify-magento-connector' },
                { text: 'Shopify Prestashop connector', link: '/zenith/featured-app/connector/shopify-prestashop-connector' },
                { text: 'Soopos connector', link: '/zenith/featured-app/connector/soopos-connector' },
                { text: 'Squarespace connector', link: '/zenith/featured-app/connector/squarespace-connector' },
                { text: 'SquareUp connector', link: '/zenith/featured-app/connector/squareup-connector' },
                { text: 'Subscription App Connector', link: '/zenith/featured-app/connector/subscription-app-connector' },
                { text: 'WooCommerce connector', link: '/zenith/featured-app/connector/woocommerce-connector' }
              ]
            },
            {
              text: 'Seller add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Affiliate referral seller', link: '/zenith/featured-app/seller-add-ons/affiliate-referral-seller' },
                { text: 'Ask a question', link: '/zenith/featured-app/seller-add-ons/ask-a-question' },
                { text: 'Email marketing', link: '/zenith/featured-app/seller-add-ons/email-marketing' },
                { text: 'Print on demand-dynamic mockups', link: '/zenith/featured-app/seller-add-ons/print-on-demand-dynamic-mockups' },
                { text: 'PWA', link: '/zenith/featured-app/seller-add-ons/pwa' },
                { text: 'Seller and customer badge', link: '/zenith/featured-app/seller-add-ons/seller-and-customer-badge' },
                { text: 'Seller buyer chat', link: '/zenith/featured-app/seller-add-ons/seller-buyer-chat' },
                { text: 'Seller KYC', link: '/zenith/featured-app/seller-add-ons/seller-KYC' },
                { text: 'Seller membership', link: '/zenith/featured-app/seller-add-ons/seller-membership' },
                { text: 'Seller tags and categories', link: '/zenith/featured-app/seller-add-ons/seller-tags-and-categories' },
                { text: 'Seller time slot management', link: '/zenith/featured-app/seller-add-ons/seller-time-slot-management' },
                { text: 'Seller vacation app', link: '/zenith/featured-app/seller-add-ons/seller-vacation-app' },
                { text: 'Social media login', link: '/zenith/featured-app/seller-add-ons/social-media-login' },
                // { text: 'Social network tabs', link: '/zenith/featured-app/seller-add-ons/social-network-tabs' },
                { text: 'WhatsApp integration', link: '/zenith/featured-app/seller-add-ons/whatsapp-integration' }
              ]
            },
            {
              text: 'Marketplace product add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Artist product design', link: '/zenith/featured-app/marketplace-product-add-ons/artist-product-design' },
                { text: 'Booking product', link: '/zenith/featured-app/marketplace-product-add-ons/booking-product' },
                { text: 'Crowdfunding', link: '/zenith/featured-app/marketplace-product-add-ons/crowdfunding' },
                { text: 'Custom options', link: '/zenith/featured-app/marketplace-product-add-ons/custom-options' },
                { text: 'Daily deals', link: '/zenith/featured-app/marketplace-product-add-ons/daily-deals' },
                { text: 'Delivery boy integration', link: '/zenith/featured-app/marketplace-product-add-ons/delivery-boy-integration' },
                { text: 'Delivery slot management', link: '/zenith/featured-app/marketplace-product-add-ons/delivery-slot-management' },
                { text: 'E-signature', link: '/zenith/featured-app/marketplace-product-add-ons/e-signature' },
                { text: 'Favorite product | seller', link: '/zenith/featured-app/marketplace-product-add-ons/favorite-product-seller' },
                { text: 'Global product', link: '/zenith/featured-app/marketplace-product-add-ons/global-product' },
                { text: 'Manage Global Product Stock', link: '/zenith/featured-app/marketplace-product-add-ons/global-product-stock' },
                { text: 'Indian GST', link: '/zenith/featured-app/marketplace-product-add-ons/indian-gst' },
                { text: 'Live commerce', link: '/zenith/featured-app/marketplace-product-add-ons/live-commerce' },
                { text: 'Make an offer', link: '/zenith/featured-app/marketplace-product-add-ons/make-an-offer' },
                { text: 'Pack product integration', link: '/zenith/featured-app/marketplace-product-add-ons/pack-product-integration' },
                { text: 'Pay what you want', link: '/zenith/featured-app/marketplace-product-add-ons/pay-what-you-want' },
                { text: 'Preorder integration', link: '/zenith/featured-app/marketplace-product-add-ons/preorder-integration' },
                { text: 'Product auction for seller', link: '/zenith/featured-app/marketplace-product-add-ons/product-auction-for-seller' },
                { text: 'Product expiry', link: '/zenith/featured-app/marketplace-product-add-ons/product-expiry' },
                { text: 'Product feed', link: '/zenith/featured-app/marketplace-product-add-ons/product-feed' },
                { text: 'Product review', link: '/zenith/featured-app/marketplace-product-add-ons/product-review' },
                { text: 'Size Chart', link: '/zenith/featured-app/marketplace-product-add-ons/size-chart' },
                { text: 'Slot pricing', link: '/zenith/featured-app/marketplace-product-add-ons/slot-pricing' },
                { text: 'Sponsored product', link: '/zenith/featured-app/marketplace-product-add-ons/sponsored-product' },
                { text: 'Stock management', link: '/zenith/featured-app/marketplace-product-add-ons/stock-management' }
              ]
            },
            {
              text: 'Marketplace other add-ons',
              collapsible: true,
              collapsed: true,
              items: [
                { text: 'Chat GPT', link: '/zenith/featured-app/marketplace-other-add-ons/chat-gpt' },
                { text: 'Easy group buy app', link: '/zenith/featured-app/marketplace-other-add-ons/easy-group-buy' },
                { text: 'Influencer Marketplace', link: '/zenith/featured-app/marketplace-other-add-ons/influencer-marketplace' },
                { text: 'Locate your pickup store', link: '/zenith/featured-app/marketplace-other-add-ons/locate-your-pickup-store' },
                { text: 'Marketplace UGC', link: '/zenith/featured-app/marketplace-other-add-ons/marketplace-ugc' },
                // { text: 'Multivendor database backup', link: '/zenith/featured-app/marketplace-other-add-ons/multivendor-database-backup' },
                { text: 'Seller blog', link: '/zenith/featured-app/marketplace-other-add-ons/seller-blog' },
                { text: 'Subscription product with Stripe Connect', link: '/zenith/featured-app/marketplace-other-add-ons/subscription-product-with-stripe-connect' },
                { text: 'Watermark', link: '/zenith/featured-app/marketplace-other-add-ons/watermark' }
              ]
            },
            {
              text:'Marketplace Miscellaneous Add-ons',
              collapsible: true,
              collapsed: true,
              items:[
                { text: 'Admin staff', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/admin-staff' },
                { text: 'Customer order management', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/customer-order-management' },
                { text: 'Hyperlocal marketplace', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/hyperlocal-marketplace' },
                { text: 'Multi location inventory', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multi-location-inventory' },
                { text: 'Multi location inventory + Store Pickup', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multi-location-inventory-store-pickup' },               
                { text: 'Multivendor API', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/multivendor-api' },
                { text: 'Route insurance', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/route-insurance' },
                { text: 'Seller staff', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/seller-staff' },
                { text: 'SMS alert', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/sms-alert' },
                { text: 'Split cart', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/split-cart' },
                { text: 'Weglot translation', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/weglot-translation' }, 
                { text: 'ZOHO integration', link: '/zenith/featured-app/marketplace-miscellaneous-add-ons/zoho-integration' }               
              ]
            }
          ]
        },
        {
          text:' Marketplace shipping',
          collapsible: true,
          collapsed: true,
          items: [
          {text:'Marketplace shipping',link:'/zenith/marketplace-shipping/marketplace-shipping'},
          {text:'Country wise shipping',link:'/zenith/marketplace-shipping/country-wise-shipping'},
          {text:'Multiple shipping',link:'/zenith/marketplace-shipping/multiple-shipping'},
          {text:'Postcode shipping',link:'/zenith/marketplace-shipping/postcode-shipping'},  
          {text:'Zone wise shipping',link:'/zenith/marketplace-shipping/zone-wise-shipping'},
          ]
        },
        {
          text: 'Whitelisted IPs',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Whitelisted IPs',
              link: '/zenith/whitelisted-IPs/whitelisted-IPs'
            }
          ]
        },
        {
          text: 'Shopify App Credentials Rotation',
          collapsible: true,
          collapsed: true,
          items: [
            { text: 'How to rotate keys for the Seller Shopify Store Connector app', link: '/zenith/shopify-app-credentials-rotation/add-shopify-app-credentials-rotation' }
          ]
        },
        {
          text: 'Distributed Marketplace',
          collapsible: true,
          collapsed: true,
          items: [
            {
              text: 'Distributed Marketplace',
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
              text: 'Hyperlocal marketplace',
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
              text: 'E book marketplace',
              link: '/zenith/digital-marketplace/e-book-marketplace'
            },
            {
              text: 'Music marketplace',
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
              text: 'B2B marketplace',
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
              text: 'C2C marketplace',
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
              text: 'Auction marketplace',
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
              text: 'Appointment & Booking Marketplace',
              link: '/zenith/service-based-marketplace/appointment-&-booking-marketplace'
            },
            {
              text: 'Rental Marketplace',
              link: '/zenith/service-based-marketplace/rental-marketplace'
            },
            {
              text: 'Service Marketplace',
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
              text: 'Crowdfunding marketplace',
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
              text: 'Freelancing marketplace',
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
              text: 'Artist Marketplace',
              link: '/zenith/creator-&-print-on-demand-marketplace/artist-marketplace'
            },
            {
              text: 'Print-on-Demand Marketplace',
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
              text: 'Digital Storage',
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
