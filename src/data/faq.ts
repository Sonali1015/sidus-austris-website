export interface FAQItem {
  question: string;
  answer: string;
  initiallyOpen?: boolean;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What makes SIDUS AUSTRIS timepieces special?",
    answer:
      "Our timepieces are designed in Australia, bringing together refined design, reliable performance, and everyday durability.",
  },
  {
    question: "Are your watches automatic or quartz?",
    answer:
      "For accurate movement information, please check the specifications for the individual timepiece or contact our team.",
  },
  {
    question: "How do I choose the correct watch size?",
    answer:
      "If you are unsure about fit, contact our team with the model you are considering and we can help you find the right information before you order.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Browse our collection, select your preferred timepiece, choose the available options, and proceed to checkout to complete your purchase.",
    initiallyOpen: true,
  },
  {
    question: "Will I receive an order confirmation?",
    answer:
      "If you have placed an order but cannot find your confirmation, please contact our team and include the email address used at checkout.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Please contact our team for the latest information about shipping availability and delivery to your location.",
  },
];
