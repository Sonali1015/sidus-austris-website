export interface PrivacyPolicySection {
  title: string;
  paragraphs: string[];
}

export const POLICY_SECTIONS: PrivacyPolicySection[] = [
  {
    title: "Overview",
    paragraphs: [
      "At SIDUS AUSTRIS, we respect your privacy and are committed to handling your personal information responsibly. This policy explains what information may be collected when you visit our website or place an order, and how it is used.",
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: [
      "When you place an order or contact us, we may collect details such as your name, email address, billing and shipping address, and order information. We may also collect basic browsing information to understand how visitors use our website.",
    ],
  },
  {
    title: "Payment Security",
    paragraphs: [
      "Payments are handled through secure payment processing services. Your payment details are protected during checkout; we do not store your full payment card details on our website.",
    ],
  },
  {
    title: "Cookies & Tracking Technologies",
    paragraphs: [
      "Our website may use cookies and similar technologies to support essential site features and understand website traffic. You can manage or disable cookies through your browser settings, though some features may not work as intended.",
    ],
  },
  {
    title: "Third-Party Links",
    paragraphs: [
      "Our website may include links to third-party websites. Those websites have their own privacy practices, and we are not responsible for their content or handling of your information. Please review their policies when you visit them.",
    ],
  },
];
