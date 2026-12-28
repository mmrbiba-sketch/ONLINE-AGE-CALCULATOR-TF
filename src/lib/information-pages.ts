export type InformationPageSection = {
  heading: string;
  paragraphs: string[];
};

export type InformationPageContent = {
  title: string;
  description: string;
  sections: InformationPageSection[];
  showEmail?: boolean;
  showWhatsApp?: boolean;
};

export const informationPages: Record<string, InformationPageContent> = {
  about: {
    title: "About Online Age Calculator",
    description:
      "Learn about the purpose, ownership, and date-first approach behind Online Age Calculator.",
    sections: [
      {
        heading: "A clear answer from calendar dates",
        paragraphs: [
          "Online Age Calculator is an online collection of date-based calculators and explanatory guides. The main age calculator turns a date of birth and a comparison date into completed years, months, and days. Related tools handle specific questions such as baby age, school cutoff comparisons, calendar age differences, and clearly labelled estimates.",
          "The site is owned by Tahir Faheem. Its goal is to make the inputs, conventions, and outputs understandable rather than presenting a number without context. Calculator results keep their relevant dates visible, and specialized estimates are labelled so they are not confused with exact measurements.",
        ],
      },
      {
        heading: "How the site approaches accuracy",
        paragraphs: [
          "Calendar ages are calculated from calendar dates, not by treating every year as a fixed decimal duration. Month lengths, leap days, and future-date validation matter to a years-months-days result. Where a convention is needed, such as a February 29 birthday in a non-leap year, the relevant calculator states the rule it uses.",
          "Some tools are estimates by nature. Pet-age comparisons depend on simplified staged guidance, tree ages depend on selected growth factors, and a tire week code may not identify an exact production day. These results are presented with their limits and are not professional, veterinary, arboricultural, or manufacturer advice.",
        ],
      },
      {
        heading: "Tahir Faheem",
        paragraphs: [
          "Tahir Faheem is the owner and creator of Online Age Calculator. He oversees the site’s date-calculation tools, explanations, and editorial updates. The project aims to show its inputs and conventions clearly rather than present unsupported or unexplained results.",
          "Questions, corrections, accessibility feedback, and article proposals are welcome. Online Age Calculator does not present calculator formulas or estimates as professional, medical, veterinary, school-placement, legal, or manufacturer advice. Articles and tool pages are reviewed against their stated date rules and updated when errors or changed conventions are identified.",
          "Contact Tahir Faheem by email at supportwebmaster899@gmail.com or by WhatsApp at +923014077533. No professional qualifications or endorsements are implied beyond the role of site owner and creator.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact Online Age Calculator",
    description:
      "Contact Online Age Calculator owner Tahir Faheem for support, corrections, and general questions.",
    sections: [
      {
        heading: "Support and feedback",
        paragraphs: [
          "For questions about the site, a possible content correction, or a calculator issue, contact the owner using one of the methods below. Include the page URL and a brief description of the issue. Do not send sensitive personal information; calculator dates can be tested locally in your browser.",
          "Email opens your mail application. WhatsApp opens the WhatsApp service, which is operated under its own terms and privacy practices. Using either external service is optional.",
        ],
      },
      {
        heading: "Editorial enquiries",
        paragraphs: [
          "If your message is a guest article proposal, include the subject, a short outline, and any sources that support factual claims. The Write for Us page explains the site’s topic and editorial expectations.",
        ],
      },
    ],
    showEmail: true,
    showWhatsApp: true,
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description:
      "Understand how Online Age Calculator handles calculator inputs, contact links, and ordinary website requests.",
    sections: [
      {
        heading: "Calculator dates",
        paragraphs: [
          "The age calculators run their date calculations in the browser. The birth dates and other values entered into a calculator are held in the page while it is open and are not submitted to an Online Age Calculator age-calculation API. The current calculator experience does not require an account or sign-in, and it does not save these values to an Online Age Calculator profile.",
          "Avoid entering information you do not need for a date calculation. If you navigate away or reload, the current page state may be cleared. Your browser, device, and network may still process ordinary technical information needed to request and display a website.",
        ],
      },
      {
        heading: "Website delivery and third-party services",
        paragraphs: [
          "The site uses hosting and delivery infrastructure to make pages available. Those providers may process standard request information, such as an IP address, browser details, and requested URL, as part of operating and securing the service. Their retention practices depend on the provider and its policies.",
          "The site stylesheet requests the Poppins typeface from Google Fonts. Loading that stylesheet and font may send technical request information to Google. Email and WhatsApp links take you to services outside Online Age Calculator; those services have separate privacy policies. Online Age Calculator does not control how an external provider handles information after you choose to use it.",
        ],
      },
      {
        heading: "Changes and questions",
        paragraphs: [
          "Online Age Calculator does not currently describe a custom analytics or advertising program in the site code. It does not save calculator entries to an account or submit them to an Online Age Calculator calculation API. Browser memory may retain page state temporarily, and standard hosting logs or external email and WhatsApp services may process technical information.",
          "This policy describes the inspected current site features and may be updated when those features or service providers change. The contact page provides the current email address for privacy questions or requests.",
        ],
      },
    ],
    showEmail: true,
  },
  terms: {
    title: "Terms of Use",
    description:
      "Read the basic terms for accessing and using Online Age Calculator calculators and articles.",
    sections: [
      {
        heading: "Using the site",
        paragraphs: [
          "Online Age Calculator provides date calculations, general information, and estimates for personal reference. You are responsible for entering accurate dates and checking that the selected convention matches the purpose for which you need a result. Results should be read with their displayed inputs and explanatory notes.",
          "You may use the site for lawful personal or informational purposes. Do not attempt to disrupt the service, interfere with another person’s access, or misuse the site or its content. Nothing on the site grants ownership of third-party names, marks, or materials.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "Calendar calculations follow the rules described on the relevant page. Estimate tools are approximate and may differ from an assessment made with additional information. The site does not promise that a result will satisfy a particular legal, school, employment, medical, insurance, or manufacturer requirement.",
          "Online Age Calculator is provided without a guarantee that it will be uninterrupted or suitable for every purpose. To the extent allowed by applicable law, the owner is not responsible for decisions made solely from an unverified calculation or estimate. Nothing in these terms removes rights that cannot legally be excluded.",
        ],
      },
      {
        heading: "Updates and contact",
        paragraphs: [
          "These terms may be revised as the site changes. Continued use after an update means you should review the current version. Contact the site owner if you have a question about these terms.",
        ],
      },
    ],
    showEmail: true,
  },
  disclaimer: {
    title: "Disclaimer",
    description:
      "Review the scope and limitations of Online Age Calculator date calculations and estimates.",
    sections: [
      {
        heading: "Informational calculations",
        paragraphs: [
          "Online Age Calculator tools provide date arithmetic and general informational output. Calendar results depend on the dates entered and on the convention disclosed by the relevant tool. Verify important dates and follow the instructions of the authority or organization requesting them.",
          "The chronological, baby, school, Korean, lunar, and age-difference pages answer distinct date questions. A school cutoff check is not a grade-placement decision. A Korean traditional counting-age value is cultural only; South Korea’s legal and official age is international age for ordinary official purposes since June 28, 2023.",
        ],
      },
      {
        heading: "Estimates and professional guidance",
        paragraphs: [
          "Pet-age and tree-age outputs are estimates with simplified assumptions. A tire age result describes a date code or supplied date and makes no safe-or-unsafe verdict or replacement recommendation. None of these tools replaces advice from a veterinarian, qualified arborist, tire professional, vehicle or tire manufacturer, school, legal adviser, or health professional.",
          "Online Age Calculator does not offer a fitness-age calculator or a fitness-age formula. A fitness-age concept depends on a defined method and measurements that a birth date alone cannot provide. Do not interpret an unrelated calendar-age result as a health assessment.",
        ],
      },
      {
        heading: "No professional relationship",
        paragraphs: [
          "Using the site does not create a professional, medical, legal, veterinary, or advisory relationship. Where an official rule or qualified professional gives different instructions, follow that source.",
        ],
      },
    ],
  },
  "write-for-us": {
    title: "Write for Us",
    description:
      "Pitch original, well-sourced articles about age, calendars, and practical date calculations.",
    sections: [
      {
        heading: "Topics and proposals",
        paragraphs: [
          "Online Age Calculator welcomes thoughtful proposals about calendar arithmetic, birthdays, age systems, baby-age conventions, school cutoff dates, and the limits of common age estimates. A proposal should explain the reader’s question, provide a short outline, and identify the calculator or guide it would complement.",
          "Send the proposal to the editorial email shown below. Include your name, a working title, a short summary, and reliable sources for factual claims. A proposal is not an acceptance, and the site may decline or edit material to keep it accurate, clear, and consistent with its editorial standards.",
        ],
      },
      {
        heading: "Editorial standards",
        paragraphs: [
          "Submissions must be original and written for readers, not copied from another site or assembled by paraphrasing another author’s work. Quote sparingly, attribute sources, and distinguish verified facts from estimates or personal opinion. Do not invent calculator formulas, endorsements, credentials, usage figures, or scientific certainty.",
          "Articles must not present date calculators as medical, legal, school-placement, veterinary, tire-safety, or other professional advice. Be explicit about assumptions, jurisdiction, and limitations. The editor may request revisions, factual support, or permission to use submitted illustrations before publication.",
        ],
      },
    ],
    showEmail: true,
  },
};
