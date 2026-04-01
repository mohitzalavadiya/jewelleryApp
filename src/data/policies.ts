export interface Policy {
  slug: string;
  title: string;
  content: string[];
}

export const policies: Policy[] = [
  {
    slug: 'shipping-policy',
    title: 'Shipping Policy',
    content: [
      'At Orvexa, we strive to deliver your jewelry with the utmost care and speed.',
      'We offer free standard shipping on all orders above ₹2000 across India.',
      'For orders below ₹2000, a flat shipping fee of ₹99 will be applied.',
      'Orders are typically processed within 24-48 hours and delivered within 5-7 business days depending on your location.',
      'Once your order is shipped, you will receive a tracking number via email and SMS.',
      'International shipping is currently not available, but we are working on bringing Orvexa to the world soon.'
    ]
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms and Conditions',
    content: [
      'Welcome to Orvexa. By accessing our website, you agree to comply with and be bound by the following terms and conditions.',
      'All products and information displayed on Orvexa.com constitute an invitation to offer.',
      'Orvexa reserves the right to refuse service, terminate accounts, or cancel orders at its discretion.',
      'Product prices are subject to change without prior notice.',
      'We make every effort to display the colors and details of our products as accurately as possible. However, actual colors may vary depending on your monitor settings.',
      'All content on this site is the property of Orvexa Fashions Pvt Ltd.'
    ]
  },
  {
    slug: 'return-policy',
    title: 'Return Policy',
    content: [
      'We want you to love your Orvexa jewelry. If you are not completely satisfied, we are here to help.',
      'Returns are accepted within 7 days of delivery for unworn and undamaged items in their original packaging.',
      'To initiate a return, please visit our Exchange/Return page or contact help@orvexa.com.',
      'Due to hygiene reasons, earrings are not eligible for return unless they arrive damaged.',
      'Personalized or custom-made pieces are final sale and cannot be returned.',
      'Refunds will be processed to your original payment method within 7-10 business days after we receive the returned item.'
    ]
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    content: [
      'Your privacy is important to us. This policy outlines how Orvexa collects, uses, and protects your information.',
      'We collect personal information such as name, email, and address only to process your orders and improve your shopping experience.',
      'We do not sell or share your personal data with third parties for marketing purposes.',
      'Our website uses cookies to enhance navigation and provide personalized content.',
      'We implement secure socket layer (SSL) technology to ensure your payment information is encrypted and safe.',
      'By using our site, you consent to our privacy practices as described in this policy.'
    ]
  },
  {
    slug: 'exchange-return',
    title: 'Exchange & Return',
    content: [
      'Need a different size or style? We offer a seamless exchange process.',
      'You can exchange an item within 15 days of purchase, provided it is in its original condition.',
      'If the new item has a higher price, the difference must be paid. If it is lower, we will issue a store credit.',
      'First exchange is free; subsequent exchanges may incur a handling fee of ₹150.',
      'To start an exchange, please use our portal or email us with your order number.',
      'Store credits issued for returns or exchanges are valid for 1 year.'
    ]
  },
  {
    slug: 'track-order',
    title: 'Track Your Order',
    content: [
      'Enter your order number and email address below to see the current status of your delivery.',
      '[Order Tracking Form Placeholder]',
      'If you have just placed your order, please allow 24 hours for the tracking information to update.',
      'For any issues with tracking, please contact our support team at +91-8050556004.'
    ]
  },
  {
    slug: 'sitemap',
    title: 'Sitemap',
    content: [
      'Home',
      'What\'s New',
      'Best Sellers',
      'Collections',
      'Earrings',
      'Necklaces',
      'Wristwear',
      'Rings',
      'Policy Pages'
    ]
  }
];
