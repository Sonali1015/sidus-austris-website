export interface SupportSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SupportPageContent {
  slug: string;
  title: string;
  heroImage: string;
  introHeading: string;
  intro: string;
  sections: SupportSection[];
}

export const RETURNS_PAGE: SupportPageContent = {
  slug: "returns",
  title: "Returns",
  heroImage: "/images/support/returns-hero.jpg",
  introHeading: "How can we help?",
  intro:
    "If you need help with an order, contact our team before sending anything back. We’ll confirm the options and next steps for your purchase.",
  sections: [
    {
      title: "Start a return request",
      paragraphs: [
        "Use our contact page to get in touch and include your order number, the email address used at checkout, and the reason for your request. For damaged or incorrect items, include clear photos where possible.",
        "Please wait for return instructions from our team before shipping an item.",
      ],
    },
    {
      title: "Item condition",
      paragraphs: [
        "Keep the item, packaging, and included accessories together while your request is reviewed. Return eligibility may depend on the condition of the item and the terms that apply to your order.",
      ],
    },
    {
      title: "Refunds and exchanges",
      paragraphs: [
        "Once the request has been reviewed, our team will confirm whether a refund or exchange is available and explain the applicable process. Any timing or payment-method details will be confirmed for your order.",
      ],
    },
    {
      title: "Return delivery",
      paragraphs: [
        "Return address, shipping method, and responsibility for return postage are confirmed by our team before the item is sent. Please contact us if you need help with a return.",
      ],
    },
  ],
};

export const SHIPPING_PAGE: SupportPageContent = {
  slug: "shipping",
  title: "Shipping",
  heroImage: "/images/support/shipping-hero.jpg",
  introHeading: "Delivery information",
  intro:
    "Delivery options and timing can depend on your destination and order. Contact our team for current information before placing an order.",
  sections: [
    {
      title: "Availability",
      paragraphs: [
        "Shipping destinations and available services may change. Our team can confirm whether delivery is available to your location and which options apply.",
      ],
    },
    {
      title: "Dispatch and delivery estimates",
      paragraphs: [
        "Order preparation and delivery times can vary with product availability, destination, and carrier service. We’ll share an estimate when one is available for your order.",
      ],
    },
    {
      title: "Delivery details and tracking",
      paragraphs: [
        "Please provide a complete delivery address and contact information when ordering. If you need to correct an address, contact us as soon as possible. Tracking details will be shared when available.",
      ],
    },
    {
      title: "Customs and other charges",
      paragraphs: [
        "Depending on the destination, customs duties, taxes, or handling charges may apply. Contact us before ordering if you need help understanding which charges may apply to your location.",
      ],
    },
  ],
};

export const WARRANTY_PAGE: SupportPageContent = {
  slug: "warranty",
  title: "Warranty",
  heroImage: "/images/support/warranty-hero.jpg",
  introHeading: "Support for your timepiece",
  intro:
    "Warranty coverage and duration depend on the product and purchase terms. Contact our team before arranging a repair so we can confirm the information for your timepiece.",
  sections: [
    {
      title: "Check your coverage",
      paragraphs: [
        "Warranty terms may vary by model, purchase date, and place of purchase. Refer to the documentation supplied with your order and contact us if you need help confirming coverage.",
      ],
    },
    {
      title: "Make a request",
      paragraphs: [
        "To help us review an issue, provide your order details, watch model, a description of the problem, and clear photos where relevant. Our team will advise you on the next step.",
      ],
    },
    {
      title: "Assessment and repairs",
      paragraphs: [
        "Please wait for instructions before sending a watch for assessment or repair. Opening the case or arranging an unauthorised repair may affect eligibility under the terms that apply to your purchase.",
      ],
    },
    {
      title: "Wear and accidental damage",
      paragraphs: [
        "Normal wear, accidental damage, and damage resulting from improper use may be treated differently from manufacturing issues. The applicable warranty terms and any rights under local law determine the outcome of a claim.",
      ],
    },
  ],
};

export const INSTRUCTIONS_PAGE: SupportPageContent = {
  slug: "instructions",
  title: "Instructions",
  heroImage: "/images/support/instructions-hero.jpg",
  introHeading: "Using and caring for your watch",
  intro:
    "Watch functions vary by model. Use the instructions supplied with your specific timepiece for operation; the notes here are general care guidance only.",
  sections: [
    {
      title: "Before adjusting your watch",
      paragraphs: [
        "Check the model-specific guide before setting the time, date, or any additional function. If your watch has a crown or pushers, do not force them; contact our team if you are unsure how they work.",
      ],
    },
    {
      title: "Water resistance",
      paragraphs: [
        "Water resistance ratings and care requirements vary by model and can be affected by wear or servicing. Check your watch’s stated rating and manual before exposing it to water, and avoid operating controls while the watch is wet.",
      ],
    },
    {
      title: "Cleaning",
      paragraphs: [
        "Wipe the case and bracelet with a soft, clean cloth. Avoid solvents, abrasive cleaners, and unnecessary moisture. Follow the model guide for any cleaning that involves water.",
      ],
    },
    {
      title: "Straps and servicing",
      paragraphs: [
        "Strap fittings and servicing needs vary by watch. Use a qualified watchmaker for adjustments or repairs, and do not open the case yourself.",
      ],
    },
  ],
};
