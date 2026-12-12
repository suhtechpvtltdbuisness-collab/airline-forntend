export const navLinks = [
  { label: "Flights", to: "/flights" },
  { label: "Buses", to: "/buses" },
  { label: "Recharge & Bills", to: "/recharge" },
  { label: "Support", to: "/help" },
];

export const footerColumns = [
  { title: "Explore", links: navLinks.slice(0, 3) },
  {
    title: "Company",
    links: [
      { label: "About TwoPay", to: "/about" },
      { label: "Contact Us", to: "/help/contact" },
      { label: "Become a Partner", to: "/partner/signup" },
      { label: "FAQs", to: "/help/faqs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Refund & Cancellation Policy", to: "/refund-policy" },
    ],
  },
];
