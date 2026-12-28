import type { FAQItem } from "./calculator-faqs";

export const blogFaqs: Record<string, FAQItem[]> = {
  "/blog/how-to-calculate-your-age": [
    {
      question: "What is the most accurate way to calculate age?",
      answer:
        "Use the complete birth date and comparison date, count calendar years and months, then count remaining days with a stated month-end and leap-day convention.",
    },
    {
      question: "Why does subtracting birth year from current year sometimes give the wrong age?",
      answer:
        "Because that subtraction assumes this year's birthday has already happened. If your birthday is still ahead in the current year, you have not completed that year yet, so subtract one from the year difference to get your true completed age.",
    },
    {
      question: "How is age counted for someone born on 29 February in a non-leap year?",
      answer:
        "Online Age Calculator treats the birthday as 28 February in non-leap years, so the person turns a year older on 28 February. Some other systems use 1 March instead, which can make results differ by one day around that date.",
    },
  ],
  "/blog/how-old-am-i-in-days": [
    {
      question: "Does an age-in-days count include the birth date?",
      answer:
        "The elapsed-day convention does not add the starting date as an extra day, so the count is zero on the date of birth.",
    },
    {
      question: "Why is my age in days not just my age in years times 365?",
      answer:
        "Because leap days are real days you have lived through. Each 29 February since your birth adds one extra day, so over decades the true day count is noticeably higher than years multiplied by 365 alone would suggest.",
    },
    {
      question: "Am I one day old on the day I am born?",
      answer:
        "No. Elapsed age counts zero on the birth date, because no full day has passed yet. You become one day old on the following date, and the same logic applies at every birthday and milestone after that.",
    },
  ],
  "/blog/how-old-am-i-in-weeks": [
    {
      question: "How do I convert days to weeks?",
      answer:
        "Divide elapsed calendar days by seven; the quotient is complete weeks and the remainder is zero to six days.",
    },
    {
      question: "Why is a 30-year-old not exactly 1,560 weeks old?",
      answer:
        "Because each year contains 52 weeks plus one or two extra days. Those extra days accumulate, so by age 30 they add several whole weeks beyond thirty times fifty-two, plus a remainder of a few days.",
    },
    {
      question: "Does my age in weeks tell me the weekday of my birthday?",
      answer:
        "Yes, through the remainder. Divide your elapsed days by seven; the leftover days show how many weekdays your birthday has shifted from the weekday you were born on. A remainder of zero means the same weekday.",
    },
  ],
  "/blog/how-old-am-i-in-months": [
    {
      question: "Are all calendar months the same length?",
      answer:
        "No. Calendar months have different lengths, so a precise age in months uses calendar boundaries rather than a fixed 30-day conversion.",
    },
    {
      question: "Why does my baby born on 31 January turn one month old on 28 February?",
      answer:
        "Because February has no 31st day. Online Age Calculator clamps the monthly anniversary to the last day of the shorter month, so 28 February completes the first month. Without clamping, that baby would have no February anniversary at all.",
    },
    {
      question: "Is 24 months exactly the same as two years old?",
      answer:
        "Yes, in calendar terms: twenty-four complete months land on the second birthday. The number of days involved varies, though, depending on which months and whether a leap day falls inside those two years of life.",
    },
  ],
  "/blog/lunar-age-explained": [
    {
      question: "Is an average-based lunar age a lunar-calendar conversion?",
      answer:
        "No. Dividing elapsed days by an average lunar-year length is an estimate, not a conversion into a specific lunar calendar.",
    },
    {
      question: "Why is my lunar age higher than my normal age?",
      answer:
        "Because a lunar year of twelve average lunar months lasts about 354 days, roughly eleven days shorter than a solar year. More of those shorter years fit into your lifetime, so the lunar figure runs ahead of your solar age.",
    },
    {
      question: "Is lunar age the same as my age in the Islamic or Chinese calendar?",
      answer:
        "No. This is an average estimate based on dividing elapsed days by 29.53059. Real lunar calendars follow actual new moons month by month, and the Chinese calendar adds leap months, so a true conversion can give a different result.",
    },
  ],
  "/blog/age-difference-between-two-people": [
    {
      question: "Can a correctly ordered age difference be negative?",
      answer:
        "No. Order the birth dates from earlier to later and report the interval as a non-negative value.",
    },
    {
      question: "Does the age difference between two people change as they get older?",
      answer:
        "No. The gap in days between their birth dates is fixed for life. It only feels smaller over time because the same gap becomes a smaller proportion of each person's total age as both grow older together.",
    },
    {
      question: "Why can subtracting two current ages give a slightly different answer?",
      answer:
        "Because months have different lengths, subtracting years, months and days separately can shift the remainder by a few days. Calculating directly from the earlier birth date to the later one gives the consistent result, and the total days always agree.",
    },
  ],
  "/blog/leap-year-birthday-age-calculation": [
    {
      question: "When is a February 29 birthday reached in a non-leap year?",
      answer:
        "Online Age Calculator uses February 28 as the anniversary in non-leap years; an organization may specify another convention for its own purposes.",
    },
    {
      question: "Do leap-day babies only have a birthday every four years?",
      answer:
        "No. They have a birthday point every year; only the exact calendar date, 29 February, occurs in leap years. In non-leap years Online Age Calculator uses 28 February, while some people and organisations celebrate or record it on 1 March instead.",
    },
    {
      question: "Why does my age change on 28 February here but not elsewhere?",
      answer:
        "Different systems choose different stand-in dates for the missing 29 February. Online Age Calculator uses 28 February in non-leap years. Another system may use 1 March, so results can differ by one day around the end of February.",
    },
  ],
  "/blog/chronological-age-explained": [
    {
      question: "Is chronological age the same as biological age?",
      answer:
        "No. Chronological age is calendar time since birth; biological age refers to other kinds of assessment and cannot be inferred from a birth date alone.",
    },
    {
      question: "Is chronological age just my age in years?",
      answer:
        "It can be stated that way, but it can also include months and days for precision. Saying someone is 15 years, 11 months and 30 days old is more exact than rounding to 15 or 16 years.",
    },
    {
      question: "Why is my age one less than the year subtraction suggests?",
      answer:
        "Because your birthday has not happened yet this year. Subtracting the birth year from the current year gives the age you will reach on your next birthday, not necessarily the age you are today.",
    },
  ],
  "/blog/baby-age-in-weeks-and-months": [
    {
      question: "Why can a baby’s age be shown in both weeks and months?",
      answer:
        "Weeks group elapsed days into sevens, while months follow calendar dates; they are separate descriptions of the same interval.",
    },
    {
      question: "Is 12 weeks the same as 3 months?",
      answer:
        "Not exactly. Twelve weeks is 84 days, while three calendar months is usually around 89 to 92 days depending on which months are involved. A baby who is 12 weeks old is slightly younger than a baby who is 3 months old.",
    },
    {
      question: "When do people stop counting a baby's age in weeks?",
      answer:
        "There is no fixed rule, but many people use weeks for roughly the first two to three months, then switch to months because the numbers become easier to say and compare. The birth date remains the clearest reference at any stage.",
    },
  ],
  "/blog/when-do-children-start-school": [
    {
      question: "Is one school-entry cutoff date used everywhere?",
      answer:
        "No. Cutoff dates and entry rules vary by jurisdiction and school, so check the current official policy.",
    },
    {
      question: "My child misses the cutoff by a few days. Can they start early?",
      answer:
        "It depends on the system. Some allow early entry or deferral in defined circumstances, others apply the cutoff strictly. Ask your local authority or school what options exist, what evidence they need and what deadlines apply.",
    },
    {
      question: "How old will my child be when they start school?",
      answer:
        "Work out their age on the first day of term using their birth date, once you know your local starting age and cutoff. Children in the same class can differ by almost a year in age because of where birthdays fall.",
    },
  ],
  "/blog/korean-age-system-explained": [
    {
      question: "Which age system is official in South Korea?",
      answer:
        "Since June 28, 2023, international age is the legal and official age for ordinary official purposes; traditional counting age is cultural.",
    },
    {
      question: "Why is a newborn counted as one in traditional Korean age?",
      answer:
        "The traditional system counts the year of birth as the first year of life, so a baby starts at one rather than zero. Everyone then gains a year together on 1 January, regardless of their individual birthday.",
    },
    {
      question: "Which age should I use on official forms in South Korea now?",
      answer:
        "Since the 2023 reform, official and legal contexts generally use international age, meaning completed years since your birth date. If a form is unclear, provide your birth date and follow the instructions of the organisation issuing it.",
    },
  ],
  "/blog/how-to-calculate-dog-age": [
    {
      question: "Is multiplying a dog’s age by seven reliable?",
      answer:
        "No. It is an oversimplification; staged estimates vary and remain approximate, not a veterinary assessment.",
    },
    {
      question: "Is one dog year really equal to seven human years?",
      answer:
        "No, it is a rough rule of thumb. Dogs mature quickly in their first years and then age at rates that vary with size and breed, so a single multiplier cannot give an accurate human equivalent for every dog.",
    },
    {
      question: "What age should I give for my dog on forms?",
      answer:
        "Give the dog's actual calendar age, or birth date if known, and say if it is an estimate. Human-equivalent figures are only rough comparisons and should not be used in veterinary, insurance or boarding records.",
    },
  ],
  "/blog/how-to-calculate-cat-age": [
    {
      question: "Does every cat age at the same human-equivalent rate?",
      answer:
        "No. Staged cat-age comparisons are broad estimates, and individual health and development vary.",
    },
    {
      question: "Is one cat year really equal to seven human years?",
      answer:
        "No, that old rule is too simple. A common estimate counts the first cat year as about 15 human years, the second as about nine more, and each later year as about four. It remains a rough life-stage comparison, not an exact conversion.",
    },
    {
      question: "Can this calculation tell me how healthy my cat is?",
      answer:
        "No. The calculation only converts age into an approximate human comparison. It cannot assess weight, teeth, organs, pain, or behaviour. If your cat's habits, appetite, drinking, mobility, or grooming change, ask a veterinarian rather than relying on an age chart.",
    },
  ],
  "/blog/how-to-estimate-tree-age": [
    {
      question: "Does circumference give an exact tree age?",
      answer:
        "No. A circumference-and-growth-factor method is an estimate; species and growing conditions can substantially affect the result.",
    },
    {
      question: "Is counting tree rings always exact?",
      answer:
        "No. Ring counting is often the closest method, but the centre may be missing or rotten, some rings can be very narrow or hard to read, and growth patterns vary. A careful count may still be a minimum age rather than an exact age.",
    },
    {
      question: "Can I estimate age from trunk size alone?",
      answer:
        "Only roughly. Divide circumference by about 3.14 to estimate diameter, then multiply by a species growth factor. Because soil, water, light, competition, and climate change growth rates, the result should be reported as an approximate range, not a precise age.",
    },
  ],
  "/blog/how-to-read-tire-age-code": [
    {
      question: "What do the last four DOT date-code digits mean?",
      answer:
        "The first two digits indicate the production week and the final two indicate the year, such as 2319 for week 23 of 2019.",
    },
    {
      question: "What does a tire code ending in 1219 mean?",
      answer:
        "It means the tire was manufactured in week 12 of 2019. The last four digits of the DOT code are read as week then year, so 12 is the week and 19 is the year. Always check each tire separately, including the spare.",
    },
    {
      question: "What if my tire has only a three-digit date code?",
      answer:
        "That usually indicates a pre-2000 tire, where the code showed week and only the final digit of the year, leaving the decade ambiguous. Treat it as very old until a tire professional inspects it; do not assume it belongs to a recent decade.",
    },
  ],
  "/blog/what-is-fitness-age": [
    {
      question: "Can a birth date alone determine fitness age?",
      answer:
        "No. Fitness-age methods vary and require a defined method and measurements; Online Age Calculator does not provide a fitness-age formula or calculator.",
    },
    {
      question: "Does a lower fitness age mean I am medically younger?",
      answer:
        "No. It means a model rated inputs such as estimated aerobic fitness as typical of a younger age group. It does not measure every organ or risk factor and cannot diagnose or rule out illness. Treat it as a rough comparison and motivational trend only.",
    },
    {
      question: "Why do different apps give different fitness ages?",
      answer:
        "They use different inputs and formulas. One may estimate VO2 max from heart rate, another may use questionnaire answers, waist size, or activity. Measurement error also varies. Compare trends within the same tool and method rather than treating numbers from different apps as interchangeable.",
    },
  ],
  "/blog/age-calculation-formulas-explained": [
    {
      question: "Can I calculate exact calendar age using 365.25 days per year?",
      answer:
        "That gives an estimate, not an exact years-months-days calendar result. Exact age uses real calendar boundaries and a stated convention.",
    },
    {
      question: "How do I convert total days of age into weeks?",
      answer:
        "Divide total days by seven. For example, 9,839 days divided by seven is about 1,405.57 weeks, which is 1,405 whole weeks plus four remaining days. Keep the remainder if exactness matters rather than rounding the result without saying so.",
    },
    {
      question: "Why does dividing days by 365 give a different age?",
      answer:
        "Because calendar years include leap days and months of different lengths, while 365 is only an average approximation. Birthday-based age changes on the anniversary date. Dividing by 365 can be close, but it may be wrong near a birthday or eligibility deadline.",
    },
  ],
  "/blog/age-calculator-vs-date-calculator": [
    {
      question: "When should I use an age calculator?",
      answer:
        "Use one for a date-of-birth comparison and an age breakdown; use a general date calculator for broader date arithmetic.",
    },
    {
      question: "Can a date calculator work out someone's age?",
      answer:
        "It can give the interval between a birth date and another date in total days or weeks, but that is not the same as calendar age in years, months, and days. For birthday-based questions, an age calculator presents the result in the clearer, expected format.",
    },
    {
      question: "Why do the two calculators seem to disagree?",
      answer:
        "They usually answer different questions. An age calculator counts calendar years, months, and days from birth, while a date calculator counts elapsed days or adds a period. Check target dates, day-month order, leap years, and inclusive counting before assuming either result is wrong.",
    },
  ],
};
