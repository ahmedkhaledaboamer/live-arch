// Company details used across the site: navbar, contact, footer, WhatsApp, SEO.

export const site = {
  name: 'Live Arch',
  legalName: 'Live Arch Luxury Amenities',
  url: 'https://live-arch.com',
  logo: { src: '/images/logo.png', alt: 'Live Arch — Luxury Amenities' },
  tagline: 'Crafting immersive spaces that redefine comfort, wellness and luxury living.',
  description:
    'Live Arch designs and delivers bespoke luxury amenities in Dubai — home cinemas, private gyms, swimming pools, jacuzzis, saunas, steam rooms and commercial acoustics, turnkey.',
  location: 'Dubai, UAE',
  address: 'Dry Docks Warehouse 139B, Al Jadaf, Dubai, United Arab Emirates',
  mapQuery: 'Dry Docks Warehouse 139B, Al Jadaf, Dubai',
  email: 'nijas@live-arch.com',
  phones: [
    { label: '+971 52 270 3144', href: 'tel:+971522703144' },
    { label: '+971 55 568 5634', href: 'tel:+971555685634' },
  ],
  whatsapp: {
    number: '971522703144',
    href: 'https://wa.me/971522703144',
    label: 'Chat with us on WhatsApp',
  },
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/luxuryamenitites',
      iconPath:
        'M14 8.5V6.6c0-.8.5-1 .9-1H17V2h-3c-3.3 0-4 2.5-4 4.1v2.4H8V12h2v10h4V12h2.7l.3-3.5H14z',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/__live__arch__/',
      iconPath:
        'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/live-arch-luxury-amenities',
      iconPath:
        'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5z',
    },
  ],
  footerNote: 'Luxury Amenities · Dubai',
  copyright: `© ${new Date().getFullYear()} Live Arch Luxury Amenities. All rights reserved.`,
}

/** WhatsApp link with a pre-filled message. */
export const whatsappLink = (text) => `${site.whatsapp.href}?text=${encodeURIComponent(text)}`
