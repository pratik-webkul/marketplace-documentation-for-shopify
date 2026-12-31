import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const details = {
  'Getting Started': ['book', 'Set up your store and welcome your first sellers.'],
  Configuration: ['settings', 'Adjust marketplace settings, policies and preferences.'],
  Seller: ['people', 'Manage seller accounts, profiles and notifications.'],
  Product: ['product', 'Add, import and organize your product catalog.'],
  Order: ['order', 'Track orders, review risk and manage fulfillment.'],
  Commission: ['percent', 'Choose how you earn a share of each sale.'],
  'Payment Flow': ['payment', 'Pay sellers and connect payment providers.'],
  'Mail Configuration': ['mail', 'Connect your email account to send notifications.'],
  'Upgraded Features': ['upgrade', 'Explore improvements to marketplace tools.'],
  'Featured app': ['apps', 'Connect services and explore marketplace add-ons.'],
  'Marketplace shipping': ['truck', 'Set shipping methods and delivery rates.'],
  'Whitelisted IPs': ['shield', 'Find IP addresses for access rules.'],
  'Key rotation': ['key', 'Update credentials for Shopify, PayPal Payout, RazorpayX, Stripe and SMTP.'],
  'Distributed Marketplace': ['globe', 'Connect stores in a distributed network.'],
  'Hyperlocal Marketplace': ['pin', 'Show nearby sellers and local products.'],
  'Digital Marketplace': ['book', 'Sell music and e-books online.'],
  'B2B Marketplace': ['briefcase', 'Support sales between businesses.'],
  'C2C Marketplace': ['people', 'Let customers sell to each other.'],
  'Auction Marketplace': ['hammer', 'Run auctions and accept bids.'],
  'Service-Based Marketplace': ['calendar', 'Offer services and manage bookings.'],
  'Crowdfunding Marketplace': ['chart', 'Help sellers fund projects through campaigns.'],
  'Freelancing Marketplace': ['briefcase', 'Connect clients with freelancers.'],
  'Creator & Print-on-Demand Marketplace': ['edit', 'Sell custom designs and printed products.'],
  'Digital Storage': ['storage', 'Manage storage for digital files.']
}

function articles(items, parents, topicUrl) {
  return items.flatMap(({ text, link, items = [] }) => [
    ...(link ? [{ text, parents, topicUrl, href: withBase(/\/$|\.html$/.test(link) ? link : link + '.html') }] : []),
    ...articles(items, [...parents, text.trim()], topicUrl)
  ])
}

export function useTopics() {
  const { theme } = useData()
  return computed(() => theme.value.sidebar['/zenith/'].map(group => {
    const title = group.text.trim()
    const [icon, description] = details[title] || ['document', 'Explore guides for ' + title]
    const url = withBase('/?topic=' + encodeURIComponent(title))
    return { title, icon, description, url, guides: articles(group.items, [title], url) }
  }))
}
