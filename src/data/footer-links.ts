export type FooterLink = {
  label: string
  to?: string
}

export type FooterLinkGroup = {
  title: string
  links: FooterLink[]
}

export const footerLinks: FooterLinkGroup[] = [
  {
    title: "CUSTOMER CARE",
    links: [
      { label: "FAQ" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "NAVIGATION",
    links: [
      { label: "Home", to: "/" },
      { label: "Shop", to: "/shop" },
      { label: "Gallery", to: "/gallery" },
      { label: "About Us", to: "/about" },
    ],
  },
  {
    title: "OTHER",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Term & Conditions", to: "/terms" },
    ],
  },
]
