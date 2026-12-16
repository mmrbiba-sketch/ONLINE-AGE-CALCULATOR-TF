import type { FAQItem } from "./calculator-faqs";

export const blogFaqs: Record<string, FAQItem[]> = {
  "/blog/how-to-calculate-your-age": [
    {
      question: "What is the most accurate way to calculate age?",
      answer:
        "Use the complete birth date and comparison date, count calendar years and months, then count remaining days with a stated month-end and leap-day convention.",
    },
  ],
  "/blog/how-old-am-i-in-days": [
    {
      question: "Does an age-in-days count include the birth date?",
      answer:
        "The elapsed-day convention does not add the starting date as an extra day, so the count is zero on the date of birth.",
    },
  ],
  "/blog/how-old-am-i-in-weeks": [
    {
      question: "How do I convert days to weeks?",
      answer:
        "Divide elapsed calendar days by seven; the quotient is complete weeks and the remainder is zero to six days.",
    },
  ],
  "/blog/how-old-am-i-in-months": [
    {
      question: "Are all calendar months the same length?",
      answer:
        "No. Calendar months have different lengths, so a precise age in months uses calendar boundaries rather than a fixed 30-day conversion.",
    },
  ],
  "/blog/lunar-age-explained": [
    {
      question: "Is an average-based lunar age a lunar-calendar conversion?",
      answer:
        "No. Dividing elapsed days by an average lunar-year length is an estimate, not a conversion into a specific lunar calendar.",
    },
  ],
  "/blog/age-difference-between-two-people": [
    {
      question: "Can a correctly ordered age difference be negative?",
      answer:
        "No. Order the birth dates from earlier to later and report the interval as a non-negative value.",
    },
  ],
  "/blog/leap-year-birthday-age-calculation": [
    {
      question: "When is a February 29 birthday reached in a non-leap year?",
      answer:
        "AgeCalc uses February 28 as the anniversary in non-leap years; an organization may specify another convention for its own purposes.",
    },
  ],
  "/blog/age-calculation-for-february-29-birthdays": [
    {
      question: "Should I change a February 29 birth date in an ordinary year?",
      answer:
        "Keep the original February 29 date and apply the calculator’s clearly stated anniversary convention only when needed.",
    },
  ],
  "/blog/chronological-age-explained": [
    {
      question: "Is chronological age the same as biological age?",
      answer:
        "No. Chronological age is calendar time since birth; biological age refers to other kinds of assessment and cannot be inferred from a birth date alone.",
    },
  ],
  "/blog/baby-age-in-weeks-and-months": [
    {
      question: "Why can a baby’s age be shown in both weeks and months?",
      answer:
        "Weeks group elapsed days into sevens, while months follow calendar dates; they are separate descriptions of the same interval.",
    },
  ],
  "/blog/when-do-children-start-school": [
    {
      question: "Is one school-entry cutoff date used everywhere?",
      answer:
        "No. Cutoff dates and entry rules vary by jurisdiction and school, so check the current official policy.",
    },
  ],
  "/blog/korean-age-system-explained": [
    {
      question: "Which age system is official in South Korea?",
      answer:
        "Since June 28, 2023, international age is the legal and official age for ordinary official purposes; traditional counting age is cultural.",
    },
  ],
  "/blog/korean-age-vs-international-age": [
    {
      question: "Why can traditional Korean age be higher?",
      answer:
        "The traditional convention starts at one at birth and adds a year each January 1, unlike international age, which increases on birthdays.",
    },
  ],
  "/blog/how-to-calculate-dog-age": [
    {
      question: "Is multiplying a dog’s age by seven reliable?",
      answer:
        "No. It is an oversimplification; staged estimates vary and remain approximate, not a veterinary assessment.",
    },
  ],
  "/blog/how-to-calculate-cat-age": [
    {
      question: "Does every cat age at the same human-equivalent rate?",
      answer:
        "No. Staged cat-age comparisons are broad estimates, and individual health and development vary.",
    },
  ],
  "/blog/how-to-estimate-tree-age": [
    {
      question: "Does circumference give an exact tree age?",
      answer:
        "No. A circumference-and-growth-factor method is an estimate; species and growing conditions can substantially affect the result.",
    },
  ],
  "/blog/how-to-read-tire-age-code": [
    {
      question: "What do the last four DOT date-code digits mean?",
      answer:
        "The first two digits indicate the production week and the final two indicate the year, such as 2319 for week 23 of 2019.",
    },
  ],
  "/blog/what-is-fitness-age": [
    {
      question: "Can a birth date alone determine fitness age?",
      answer:
        "No. Fitness-age methods vary and require a defined method and measurements; AgeCalc does not provide a fitness-age formula or calculator.",
    },
  ],
  "/blog/age-calculation-formulas-explained": [
    {
      question: "Can I calculate exact calendar age using 365.25 days per year?",
      answer:
        "That gives an estimate, not an exact years-months-days calendar result. Exact age uses real calendar boundaries and a stated convention.",
    },
  ],
  "/blog/age-calculator-vs-date-calculator": [
    {
      question: "When should I use an age calculator?",
      answer:
        "Use one for a date-of-birth comparison and an age breakdown; use a general date calculator for broader date arithmetic.",
    },
  ],
};
