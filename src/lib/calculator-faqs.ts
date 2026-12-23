export type FAQItem = {
  question: string;
  answer: string;
};

export const defaultFaqs: FAQItem[] = [
  {
    question: "Is the online age calculator free to use?",
    answer:
      "Yes. You can use the online age calculator without paying or creating an account.",
  },
  {
    question: "How do I calculate my child's age?",
    answer:
      "Enter your child's date of birth in the homepage calculator for exact age in years, months and days. Use the baby age calculator for months and weeks, or the school age calculator to check age on a school cutoff date.",
  },
  {
    question: "How does the calculator show my age?",
    answer:
      "It shows completed years, months, and days between your date of birth and today.",
  },
];

export const calculatorFaqs: Record<string, FAQItem[]> = {
  "/chronological-age-calculator": [
    {
      question: "What does chronological age mean?",
      answer:
        "Chronological age is the calendar time from a date of birth to a comparison date, expressed here in years, months, and days.",
    },
    {
      question: "When is a February 29 birthday reached in a non-leap year?",
      answer:
        "This calculator uses February 28 as the birthday in non-leap years.",
    },
    {
      question: "How are total weeks calculated?",
      answer:
        "Total calendar days are divided into complete seven-day weeks and remaining days; no year-length estimate is used.",
    },
  ],
  "/age-difference-calculator": [
    {
      question: "How do I calculate age between two dates?",
      answer:
        "Enter both birth dates in this age calculator between two dates. It orders the dates from older to younger and shows the exact interval in years, months, days and total days.",
    },
    {
      question: "Can the age difference be negative?",
      answer:
        "No. The calculator orders the birth dates from older to younger and shows a non-negative interval.",
    },
    {
      question: "What happens when both dates are the same?",
      answer:
        "The result says both people share the same birth date and shows a zero age difference.",
    },
    {
      question: "Does the result include a day count?",
      answer:
        "Yes. The result includes the calendar age difference and the elapsed number of days.",
    },
  ],
  "/baby-age-calculator": [
    {
      question: "What is corrected age?",
      answer:
        "When a due date is provided and has passed by the selected age-on date, corrected age is measured from that due date.",
    },
    {
      question: "How is baby age shown in weeks?",
      answer:
        "The total elapsed days are grouped into complete seven-day weeks plus remaining days.",
    },
    {
      question: "What if the due date is after the age-on date?",
      answer:
        "The calculator displays “Not yet due” for corrected age and never returns a negative corrected age.",
    },
  ],
  "/school-age-calculator": [
    {
      question: "Is September 1 the school cutoff everywhere?",
      answer:
        "No. September 1 is only the starting default here; cutoff dates vary by country, state, district, and school.",
    },
    {
      question: "Can I change the minimum age?",
      answer:
        "Yes. Choose the minimum age to compare with the exact age on your selected cutoff date.",
    },
    {
      question: "Does this calculator recommend a grade placement?",
      answer:
        "No. It reports age and whether a selected minimum age is met; it does not make grade-placement claims.",
    },
  ],
  "/korean-age-calculator": [
    {
      question: "Which Korean age system is official in South Korea?",
      answer:
        "Since 28 June 2023, South Korea's legal and official age is international age. Traditional counting age is cultural only, not legal.",
    },
    {
      question: "How is traditional Korean counting age calculated?",
      answer:
        "It is shown as the age-on year minus the birth year plus one, reflecting the traditional convention of being one at birth and adding a year every January 1.",
    },
    {
      question: "Does international age use the same calendar calculation as the main age tool?",
      answer:
        "Yes. It uses the shared calendar-age engine and shows completed years, months, and days on the selected date.",
    },
  ],
  "/lunar-age-calculator": [
    {
      question: "Is the lunar-years number a lunar-calendar conversion?",
      answer:
        "No. It is total calendar days divided by the average lunar year length of 354.36708 days, so it is an average-based estimate.",
    },
    {
      question: "What does approximate moons lived mean?",
      answer:
        "It estimates the number of average synodic months using 29.53059 days per moon cycle; it is separate from the lunar-years estimate.",
    },
    {
      question: "Does the lunar age result include exact calendar age?",
      answer:
        "Yes. The tool shows exact calendar years, months, days, and total days alongside the two clearly labelled average-based measures.",
    },
  ],
  "/tire-age-calculator": [
    {
      question: "How do I read a four-digit DOT tire date code?",
      answer:
        "The last four digits use two digits for the production week and two for the year. For example, 2319 means week 23 of 2019.",
    },
    {
      question: "Why does the DOT-only result use a Monday anchor?",
      answer:
        "A week code does not identify a production day, so the estimate uses Monday of the encoded ISO week as a consistent calculation anchor. An optional exact date can be entered if known.",
    },
    {
      question: "Does the calculator say whether a tire is safe?",
      answer:
        "No. It provides date information only and makes no safe-or-unsafe verdict or replacement recommendation. Check the vehicle or tire manufacturer's guidance.",
    },
  ],
  "/pet-age-calculator": [
    {
      question: "How is human-equivalent pet age estimated?",
      answer:
        "The estimate uses the staged rule shown on the page: the first year is about 15 human years, the second adds about 9, then later years use a dog-size factor or about 4 per cat year.",
    },
    {
      question: "Why does dog size affect the estimate?",
      answer:
        "The supplied AVMA-style pattern uses about 5, 6, or 7 human years for each later year for small, medium, or large dogs. It is an estimate, not an individual health assessment.",
    },
    {
      question: "Is the pet age calculator veterinary advice?",
      answer:
        "No. Breed and health vary, and this human-age comparison is only an estimate. Ask a veterinarian about an individual animal's health or care.",
    },
  ],
  "/tree-age-calculator": [
    {
      question: "How does the tree age estimate work?",
      answer:
        "It converts circumference to diameter in inches, then multiplies by a user-selected example growth-factor band to show a low-to-high estimate.",
    },
    {
      question: "Where should I measure trunk circumference?",
      answer:
        "Measure around the trunk at 1.4 metres above the ground. The factor bands are illustrative and actual growth varies by species and conditions.",
    },
    {
      question: "Is the result an exact tree age?",
      answer:
        "No. It is a circumference-based estimate and range, not a tree-ring count. Species, growing conditions, trunk shape, and measurement can change the result.",
    },
  ],
};
