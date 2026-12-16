import type { CalculatorArticleSection } from "@/components/calculator-page";

export const koreanPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The Korean age calculator compares two ways people may describe age in Korean contexts. It reports international age as completed calendar years, months, and days from a birth date to a selected age-on date. Beside it, the tool gives traditional Korean counting age as a whole number. Keeping the two results visibly separate helps prevent a cultural counting convention from being mistaken for the calendar-based age used in official settings.",
      "International age follows a familiar birthday-based approach: a person completes another year on their birthday. The traditional counting convention starts at one at birth and increases the number at the start of each calendar year. Because the systems use different rules, they can show different ages for the same person on the same day. The calculator displays the comparison, not a judgment about which personal or cultural description someone should use.",
      "Since 28 June 2023, South Korea's legal and official age is international age. Traditional counting age is cultural only and is never legal. The page makes that distinction explicit because the context matters. For a legal, administrative, medical, or eligibility question, use the relevant authority's instructions and do not treat the traditional counting number as an official age.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "A side-by-side comparison makes the source of a difference easier to understand. The calculator identifies international age in years, months, and days, then shows traditional counting age separately as a whole number. It also labels the systems instead of presenting two unexplained numbers. This framing is useful when reading older references, family explanations, entertainment media, or cultural descriptions that use a counting convention different from birthday-based age.",
      "The tool accepts an age-on date, so the comparison does not have to be limited to today. Users can inspect an age on a past date or a date that has already occurred. The date fields make the comparison reproducible: a result can be checked by reviewing the birth date and comparison date displayed with it. An age-on date in the future is rejected with a friendly message rather than being presented as a current result.",
      "The calculator avoids implying that traditional counting age is still a legal system in South Korea. It states the official change date and keeps legal age associated with international age. It also avoids adding a cultural meaning to the number beyond the formula used. This matters because a calculation can explain how two values differ without substituting for legal guidance or describing every regional and personal use of age language.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the person's birth date using the day, month, and year fields. Check each value before proceeding, especially when converting a date from a format that places the month before the day. A valid date must exist in the Gregorian calendar: for example, February has 28 days in an ordinary year and 29 in a leap year. The calculator will show an error if a field combination is incomplete or invalid.",
      "Review the Age on fields. They start with the local current date and can be changed to another date that is not in the future. Select Calculate Both Ages to see the result. International age is the completed calendar interval; traditional counting age is the comparison year minus the birth year plus one. The result repeats both dates so the values can be interpreted in the correct context.",
      "After a result appears, editing a date recalculates both values immediately. If you change the birth date, ensure it is not later than the age-on date or the current date. If you change the age-on date, the traditional number follows its year while international age changes only when its birthday and month/day interval require it. You do not need to reload the page to compare dates.",
      "Use international age when a form, institution, or authority asks for legal or official age in South Korea. The traditional number is included to explain the historical or cultural counting approach, not to provide an alternative legal answer. If a form gives its own age definition or date rule, follow that instruction. When a decision has legal consequences, confirm it with the responsible office.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "International age uses the shared calendar-age engine. It first validates the birth date and age-on date, then counts completed calendar months between them. The month count is adjusted if adding that many months to the birth date would pass the age-on date. Completed months are then expressed as years and remaining months, and the calendar days from that point become the remaining day value.",
      "Traditional Korean counting age is calculated as the age-on calendar year minus the birth year plus one. A person born in 1990 and measured in 2026 therefore has a traditional counting age of 37. This formula represents the convention that a newborn is counted as one and that the number increases on January 1, rather than on each person's birthday.",
      "The two formulas are intentionally separate. The international calculation uses the full birth and comparison dates, including month and day. The traditional counting calculation uses their year values and the starting-one convention. The result should therefore not be read as two measurements of the same birthday interval. The page labels them so users can see what rule produced each number.",
      "The engine uses Gregorian calendar dates and integer day arithmetic. It does not divide elapsed milliseconds by an assumed year length or use a decimal-year estimate for international age. A February 29 birth date follows the shared calculator's clamped-month convention, reaching February 28 in a non-leap year. That rule is stated for clarity rather than left implicit.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "For international age, count complete birthdays and calendar months after the last birthday, then count the remaining days. For traditional Korean counting age, subtract the birth year from the age-on year and add one. The first method needs an exact date interval; the second is a year-based counting convention that does not wait for a birthday.",
      "For example, someone born on June 15, 1990, and measured on December 15, 2026, has completed 36 years and six additional months by the international method. The traditional calculation is 2026 minus 1990 plus one, which equals 37. The labels matter: the first result is calendar age and the second is traditional counting age.",
      "A one-year difference between the displayed values is not an arithmetic error. It follows from beginning traditional age at one and increasing it at New Year, while international age advances at the birthday. Depending on the dates, the values can differ by more than one during part of a year. Always identify which system a source is using before comparing numbers.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "Consider a birth date of June 15, 1990 and an age-on date of December 15, 2026. The person has passed the 2026 birthday, so international age is 36 years, six months, and zero days. Traditional counting age is 2026 minus 1990 plus one, or 37. This is the required comparison example and illustrates how labels make the result understandable.",
      "Now consider the same birth date with an age-on date of January 1, 2026. International age is 35 years, six months, and 17 days because the June birthday has not yet occurred in 2026. Traditional counting age is still 37, because the counting convention adds a year on January 1. This is a clear example of why the two systems should not be collapsed into one answer.",
      "A person born on December 31 may see a rapid traditional count change the next day, on January 1, while international age remains the same until the next birthday. This difference is a direct outcome of the formulas rather than a special exception. An age-on date lets users examine that boundary using their own dates.",
      "Leap-day birthdays illustrate the calendar rules for international age. Under this calculator's convention, a person born on February 29 reaches the birthday on February 28 during a non-leap year. Traditional counting age does not inspect the birthday month or day; it uses only the two calendar years and adds one. The separate calculations make this contrast visible.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Accuracy begins with valid inputs. The calculator checks that every date exists and that the age-on date is not later than the local current date. A birth date in the future is not accepted. If a date is incomplete or invalid, the result is cleared and a readable correction message appears instead of leaving an old number visible.",
      "International age is calculated using actual calendar months, leap years, and day counts. The engine's clamped-month approach handles dates near the end of a month consistently. For a February 29 birthday in a non-leap year, the configured birthday convention is February 28. The method does not treat all years as a fixed number of days or derive headline age from milliseconds.",
      "Traditional counting age uses the explicitly stated formula: age-on year minus birth year plus one. This is a simple arithmetic convention, not a calendar duration. The calculator does not attempt to infer individual cultural preferences or substitute this result for international age in official situations.",
      "Automated tests cover the requested 1990-06-15 to 2026-12-15 comparison, including international age of 36 and traditional counting age of 37. Other tests exercise date validation and the shared calendar engine. A passing test confirms the calculation logic for its case, but users should still verify that the entered dates match the source information.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The result panel presents international age first and labels it as the legal or official system in South Korea. It displays completed years, months, and days, rather than rounding the number to a decimal. Traditional Korean counting age appears separately as a whole number and includes a cultural-only label. Both the birth date and the age-on date are repeated below the results.",
      "The calculator follows the Gregorian calendar because that is the date system used by the shared age engine and the inputs on this page. It does not convert dates between calendar systems. If a birth record uses another calendar, convert it using a trusted source before entering it and check the conversion where the date has legal or personal significance.",
      "Traditional age wording can vary across contexts and translations. This calculator uses one clearly defined convention: one at birth and one added each January 1, expressed by the formula current year minus birth year plus one. It does not claim that every conversation or historical document uses the same terminology.",
      "The official/legal note is specific: since 28 June 2023 South Korea's legal and official age is international age; traditional counting age is cultural only, never legal. The page does not claim that every private conversation stopped using cultural age on that date. It distinguishes official age from cultural description and directs consequential questions to the relevant authority.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "International age is the same calendar-based idea used by the main online age calculator. The chronological age calculator adds other date details, including total days and weeks, the next birthday, and the birth weekday. These tools share date arithmetic but answer distinct questions: one compares cultural and international Korean age, while another expands a single person's chronological summary.",
      "The age difference calculator compares two birth dates and identifies who is older without showing a negative interval. The school age calculator compares age against a user-selected cutoff and minimum. Neither tool determines Korean legal age; for that purpose use international age and any rule specified by the relevant authority.",
      "Related pages are linked from the More Calculators section so users can move from a cultural comparison to a general calendar calculation. The homepage contains the main tool directory. Choosing a related calculator should be based on the question being asked, not on an assumption that all age labels or institutional rules are interchangeable.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "A comparison can help readers understand a Korean-language conversation, a cultural explanation, or a reference that uses traditional counting age. Entering the same birth date and comparison date in the tool makes the two conventions concrete. It can also help someone explain why a number from an older source differs from birthday-based age.",
      "For official paperwork or a decision in South Korea, use international age unless the responsible authority explicitly instructs otherwise. The fact that a traditional number is displayed does not make it an approved substitute. When requirements depend on a particular date, institution, or legal category, verify those details directly with the office responsible.",
      "Educators, translators, researchers, and families may use the side-by-side output as a teaching aid. The labels and formula notes make the convention transparent and reduce ambiguity when communicating an age. The page is not a legal opinion, identity record, or source for verifying a person's date of birth.",
      "For a personal result, review the dates shown beneath the values before sharing them. If a date was entered in a different order than expected, correct it and let the calculator update. The result is only as meaningful as the date information and age convention selected for the context.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "Use the online age calculator for a general birthday-based result. The chronological age calculator provides extra totals and birthday details, while the age difference calculator compares two people. The baby age calculator focuses on weeks and months, and the school age calculator lets a user choose a cutoff and minimum age.",
      "The lunar age calculator provides exact calendar age alongside separately labelled average-based lunar estimates. The tire age calculator interprets a DOT week code as general date information. These tools are linked from the homepage directory, along with other calculators planned for later batches. Select a tool whose inputs and definitions match the question you need to answer.",
      "Every related page uses its own clearly labelled result and explanatory guidance. A Korean cultural counting value should not be substituted for an international age, a lunar estimate should not be described as a calendar conversion, and a tire date estimate should not be described as a safety inspection. Follow the definitions shown on each page.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const lunarPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The lunar age calculator presents three separate ways to understand elapsed time from a birth date. It first gives exact calendar age in completed years, months, and days, plus the total number of calendar days. It then displays an average-based lunar-years estimate and an approximate count of moons lived. These values use different definitions and are kept in distinct, labelled result areas.",
      "A lunar year is not a single universal calendar interval for every lunar calendar. This tool uses the specified average length of 354.36708 days only to create a comparable estimate from total elapsed days. It does not convert a Gregorian date into a lunar-calendar date, identify a lunar birthday, or count calendar years in a named lunar system.",
      "The moon estimate uses a different average: 29.53059 days per synodic month, the approximate interval between similar moon phases. This is a mathematical estimate of cycles elapsed, not an observation of the moon at a particular location or time. The calculator displays it separately from lunar years so that two different averages are not blended into one ambiguous result.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "The main benefit is transparent separation. Exact calendar age answers how much Gregorian calendar time has elapsed. Lunar years divide elapsed days by an average lunar-year length, while approximate moons divide by an average phase-cycle length. Showing these outputs side by side can support curiosity and comparison without pretending that one is a conversion of another.",
      "An editable age-on date allows users to calculate a past age as well as an age on the current local date. The result includes the birth and age-on dates and the exact day total, making both estimates traceable. If a user changes a date, the page recalculates without a reload and updates each displayed measure from the same validated interval.",
      "The page avoids using a vague label such as simply “lunar age” for every output. Instead, it names the exact calendar age, the average-based lunar years, and the approximate moons lived. Clear units and method notes help users understand what a number means before using it in a personal, educational, or informal context.",
      "Because the age-on date is checked against today's local calendar date, the tool avoids presenting future values as current age results. A future comparison date receives a friendly error. The calculator uses whole calendar dates only, with no time-of-day, timezone conversion, or millisecond division to derive the headline calendar age.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the birth date in the Day, Month, and Year fields. Confirm the date format and use a real Gregorian date. The calculator accepts a completed date only after the day, month, and year fields are all provided. Invalid combinations, such as a day that does not occur in the selected month, trigger a correction message instead of a partial result.",
      "The Age on fields default to the local current date. You may edit them to a past date that has already occurred. Select Calculate Lunar Measures to show exact calendar age, total calendar days, average-based lunar years to two decimal places, and approximate moons lived as a distinct measure. The date inputs are repeated in the result for easy review.",
      "When a result is already visible, changing any date field recalculates the output immediately. If an input becomes incomplete or invalid, the previous result is removed and a friendly message explains what to fix. This avoids leaving an old lunar estimate displayed beside newly edited dates.",
      "Read the lunar-years number as a ratio: total calendar days divided by 354.36708. Read the moons estimate as a separate ratio: total calendar days divided by 29.53059. Neither value should be interpreted as a named lunar-calendar date, a moon observation, or a medical or cultural age standard.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "The calendar engine first validates the birth and age-on dates and calculates their exact interval. It counts complete calendar months, using clamped month addition near month ends, then reports completed years, remaining months, and days. The total-day count comes from an integer Gregorian calendar-day difference. The result does not approximate a year as 365.25 days.",
      "The average-based lunar-years estimate is calculated as total calendar days divided by 354.36708. For example, 13,332 days divided by that average is approximately 37.62 lunar years. The displayed value is rounded to two decimal places for readability; the underlying calculation retains the ratio until display formatting.",
      "Approximate moons lived is calculated independently as total calendar days divided by 29.53059. Since the divisor represents an average synodic month, the result is approximate. It is not the same quantity as the lunar-years value, and the app never adds the two figures together or labels one as the other.",
      "The formulas use elapsed days as their shared input, but they answer separate questions. Calendar years and months follow real Gregorian month lengths and birthdays. Average lunar years and moons are decimal ratios based on average durations. A ratio can be useful for scale, but it does not reconstruct which lunar date or moon phase was present on a particular day.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "First find the exact number of days between the two Gregorian dates. Then divide that total by 354.36708 to estimate average lunar years. Separately, divide the same day total by 29.53059 to estimate approximate moon cycles. The calculator also reports standard calendar age so users can see the exact birthday-based result beside both averages.",
      "For the required example, the dates June 15, 1990 and December 15, 2026 are 13,332 days apart. Dividing by 354.36708 yields about 37.62 average lunar years. Dividing by 29.53059 gives about 451.4 average moon cycles. The moon-cycle number remains separate and should not be confused with the lunar-years result.",
      "The simple formula does not ask which lunar calendar a user follows or attempt to determine a month, day, leap month, or religious observance. Those require calendar-specific rules. The two averages provide estimates from elapsed days only, and the calendar result remains the exact Gregorian age calculation for the selected dates.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "Suppose a person was born on June 15, 1990 and the age-on date is December 15, 2026. The exact calendar age is 36 years, six months, and zero days, with 13,332 total days. The average-based lunar-years output is about 37.62. The approximate moons-lived output is a different number because a moon cycle is much shorter than a lunar year.",
      "For a shorter interval of 100 days, the lunar-years ratio is 100 divided by 354.36708, or about 0.28. The approximate moon count is 100 divided by 29.53059, or about 3.39. These decimal values describe portions of average periods. They do not mean that a person has reached a specific lunar birthday or experienced exactly that many visible full moons.",
      "If a user selects a date a few months after birth, exact calendar age may appear as months and days while the average-based figures appear as decimals. This is expected because the outputs have different units. Reading each label before comparing values prevents a decimal estimate from being mistaken for completed birthdays.",
      "A date pair spanning leap years is still counted using actual calendar days. Leap days increase the total-day interval when present, and that exact total becomes the numerator for both ratios. The divisor remains the average specified for each estimate. The tool does not alter the averages to create a calendar conversion for a particular year.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "The exact calendar age and total days are calculated from validated Gregorian calendar dates. Leap years and month lengths are handled by calendar rules. The app does not use a time-of-day, daylight-saving adjustment, timezone conversion, or a millisecond duration for its headline result. That keeps the output stable for the date values entered.",
      "The lunar-years figure is only as specific as its defined average: 354.36708 days. The approximate moon figure uses 29.53059 days. Both values are rounded to two decimal places in the display, so a last-digit difference may result if someone performs a separate calculation with a different rounding method. The total calendar-day value remains available for checking.",
      "Automated tests cover the required 13,332-day case and verify that the lunar-years result is about 37.62. Tests also cover invalid and future-date handling in the shared date logic. Tests verify the formulas, not the interpretation of a religious, cultural, or astronomical calendar; this page deliberately makes no calendar-conversion claim.",
      "A real-world lunar calendar may use observation, an established tabular rule, leap months, local conventions, or a named epoch. None of those inputs are represented in this average-based calculator. For an exact date conversion, consult a calendar explicitly designed for the relevant lunar tradition and location.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The result hierarchy starts with exact calendar age in years, months, and days. The total-day count follows as a separate exact quantity. Two visually distinct panels then present lunar years and approximate moons, each with a note about its averaging method. The interface repeats the birth and age-on dates to preserve context when a result is copied or reviewed.",
      "The two constants are not interchangeable. A lunar year average measures a year-like duration; the synodic-month average measures the phase cycle from one similar moon phase to the next. Multiplying one estimate by the other is unnecessary for this tool. Each is computed directly from total calendar days and shown as an independent result.",
      "Calendar-age month clamping is used for the conventional years-months-days output. For example, when a birth date near month end is advanced into a shorter month, the completed-month calculation uses the last available day. This is a calendar convention for age display and does not change the raw total-day count used for the averages.",
      "The words “lunar age” can refer to different ideas in different contexts. This page limits its promise to three explicit outputs: exact Gregorian calendar age, a ratio using the supplied average lunar year length, and a separate ratio using the average synodic month. It does not claim that these are accepted for every cultural or scientific purpose.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "The standard online age calculator answers the birthday-based calendar question and is a useful companion when only completed age is needed. The chronological age calculator adds total days, weeks, the next birthday, and the weekday of birth. This lunar page adds average-based comparisons without changing the conventional age definition.",
      "The Korean age calculator also compares more than one age convention, but it uses a specified year-based cultural counting formula rather than lunar averages. The age difference calculator compares two people. Each page labels its own units and method; a result from one tool should not be substituted for a result from another.",
      "The homepage links to the available calculator directory, and the More Calculators section links to related pages. A user can move between an exact calendar calculation and estimates while retaining the distinction between them. This linking helps visitors find the appropriate tool without suggesting that all age measures use the same calendar.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "The estimates can be used for informal exploration, classroom arithmetic, or a quick comparison of elapsed days with common average lunar periods. Showing both the divisor and the day total makes the operation reproducible. It can also be a starting point for learning why the lunar year and synodic month are different lengths.",
      "Do not use the average ratios as a substitute for an official lunar calendar, religious calendar, or astronomical ephemeris. If an event depends on a specific date, moon phase, or community rule, consult a source built for that purpose. This calculator does not observe the moon or determine local visibility.",
      "For personal records that require age, the exact calendar age is the clear Gregorian output. For a cultural description or formal requirement, use the definition requested by the relevant person or authority. This page's estimates are explanatory arithmetic, not a medical assessment, official record, or eligibility decision.",
      "When sharing an estimate, include the date pair and the label, such as “37.62 average-based lunar years.” Avoid shortening it to a claim that someone is exactly 37.62 years old in a lunar calendar. That phrasing would imply a conversion the tool does not perform.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "Return to the online age calculator for a concise calendar result, or choose chronological age for a broader summary with total days and weeks. Compare two birth dates with the age difference calculator. The Korean age calculator explains international and traditional Korean counting age using their separate formulas.",
      "The baby age calculator reports age in weeks and months and can compare actual and corrected age when a due date is provided. The school age calculator lets users enter a local cutoff and a selected minimum. These calculators are linked from the homepage and answer different date questions with specific definitions.",
      "Use the tool whose output matches the question: exact calendar age, an average-based lunar ratio, a cultural counting convention, or an age difference. Each result identifies its inputs and labels its method. If none of these methods matches a formal calendar requirement, consult a specialized calendar source instead of interpreting an estimate as a conversion.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const tirePageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The tire age calculator reads the four-digit date portion commonly found at the end of a tire's DOT identification marking. The first two digits represent a production week and the final two digits represent a year. For example, 2319 means week 23 of 2019. Enter the code and an age-on date to see a calendar-age estimate based on that week.",
      "A week code does not disclose the exact day the tire was manufactured. When no exact date is supplied, this calculator uses Monday of the encoded ISO week as a consistent calculation anchor and explains that assumption beside the result. If a reliable exact manufacture date is known, the optional date input can be used, provided that date falls within the encoded week.",
      "The output is general date information only. It does not provide a safe-or-unsafe verdict, inspect tire condition, or recommend replacement on a fixed age rule. Tire decisions depend on the specific product, vehicle, use, inspection, and maker guidance. Check the vehicle or tire manufacturer's instructions for information that applies to your equipment.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "The tool translates the final four DOT digits into a week and year, then turns that week into a readable age interval. This is helpful when a code is less intuitive than a normal calendar date. The result is displayed in years and months, with remaining calendar days available as additional context, and the entered code and age-on date are repeated.",
      "An optional exact manufacture date allows a more specific calculation when dependable documentation provides the day. The calculator checks that the entered date is inside the code's week. If a date is missing or falls outside the week, the tool reports an error instead of silently overriding the DOT information.",
      "The Monday anchor gives a reproducible estimate when the DOT code identifies only a week. It is explicitly described so users do not mistake the anchor for the actual factory date. The result is therefore transparent about its precision: week-level input supports a week-based estimate, while a verified day-level input can support a date-specific calculation.",
      "The calculator avoids simplistic condition claims. Age alone is not a full tire inspection, and this tool does not know storage history, usage, maintenance, environmental exposure, or the manufacturer's product-specific guidance. It presents an age calculation and points users to the appropriate maker information for decisions.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Find the DOT identification marking on the tire sidewall. Look for the letters DOT followed by the identification characters; the date portion is the final four digits of the applicable code. Depending on the tire, the complete marking may be present on only one sidewall, so inspect both sides if needed. If you cannot identify the code confidently, ask a tire professional to help locate it.",
      "Enter the last four digits into the DOT date code field. For example, enter 2319 for week 23 of 2019. The field accepts four numeric digits. If the code is incomplete, malformed, or represents a week that does not exist in the interpreted year, the calculator will show a friendly message and will not produce an age.",
      "The Age on date defaults to the current local date and can be changed to a date that has already occurred. The optional Manufacture date group may be left blank. If you fill it, complete all three date fields and ensure the date is within the DOT week. A partly filled date group is treated as an input error rather than ignored.",
      "Select Calculate Tire Age. The result names the DOT week, shows the calculated years and months, and states whether it used the Monday week-start anchor or the exact date you entered. It also lists the inputs used. Changing the code or dates after calculation updates the result immediately, without reloading the page.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "The calculator parses the first two digits as an ISO week number and the last two digits as a year in the 2000s. It finds the Monday that begins week one for that year, then advances by whole seven-day intervals to reach the specified week. The calculated week ends six days after that Monday. The week number is checked against the number of ISO weeks in that year.",
      "When no exact manufacture date is provided, Monday of the encoded week is the start date for the age interval. The selected age-on date is the end date. The shared calendar engine counts complete calendar months, clamps month-end additions, and expresses the interval as years, months, and days. It also computes total calendar days internally.",
      "When an optional manufacture date is provided, the calculator validates it and confirms it lies between the week start and week end, inclusive. That date replaces the Monday anchor for the interval. If the entered date is outside the encoded week, the calculation is rejected so the date and code are not presented as consistent.",
      "The resulting age is a calendar interval from the chosen anchor to the age-on date. It is not a forecast of tire performance or an assessment of condition. A DOT week code carries less precision than a manufacture date, and the Monday anchor is a consistent calculation convention rather than evidence of the exact production day.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "Read the first pair of digits as week and the last pair as year. Find the first day of that coded week, then count calendar years and months from the selected anchor date to the age-on date. If the actual manufacture date is known and verified within the week, use that date instead of the week-start anchor.",
      "For code 2319, the code means week 23 of 2019. Under ISO week numbering, that week begins on Monday, June 3, 2019. On December 15, 2026, the week-start-based age is about seven years and six months, with twelve additional days under the exact calendar breakdown. The result is an estimate anchored to the week, not a claim that manufacture occurred on June 3.",
      "This simple method does not determine the tire's current condition. It translates a date code into elapsed calendar time. If a code format, market, or tire identification marking differs from the four-digit pattern described here, do not force it into this calculation; ask the manufacturer or a qualified tire professional to interpret it.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "Enter 2319 and December 15, 2026. The week and year decode to week 23 of 2019. With the optional date left blank, the calculator anchors to Monday, June 3, 2019 and reports approximately 7 years, 6 months, and 12 days. It also explains that the DOT code gives a production week rather than a specific day.",
      "If manufacturer documentation identifies June 5, 2019 as the exact date and it falls inside week 23, entering it shifts the anchor by two days. The output will then use that exact date. The date is not accepted if it falls in a different week, because that would conflict with the code being interpreted.",
      "A code with week 53 is not automatically valid for every year. The calculator checks whether the selected ISO year contains that week. If it does not, the user receives an error. This prevents a plausible-looking but impossible week from being converted into an invented calendar date.",
      "An age-on date before the selected manufacture date cannot produce a non-negative tire age. The calculator returns a friendly validation message in that case. An age-on date in the future is also rejected, because this page is designed to report age on a date that has already occurred, not to forecast a future interval.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "The four-digit parse is deterministic: two digits for week followed by two digits for year. This page interprets the year as 2000 through 2099, matching the modern four-digit DOT date-code pattern described here. The ISO week is validated against that year's actual week count; invalid weeks are not silently carried into a neighboring year.",
      "The week-start calculation uses integer Gregorian calendar dates. It does not divide millisecond durations, assume a fixed 365.25-day year, or depend on a timezone. The displayed age is calculated with the same clamped calendar-month method used by the site's other calculators. The user can reproduce the result from the week start and age-on date shown.",
      "Tests cover code 2319 on December 15, 2026, the Monday week-start date, the approximate seven-year-six-month result, and a known manufacture date inside the week. Tests also reject an invalid week and an exact date outside the code's week. They check date arithmetic, not the physical condition or identity of a tire.",
      "The code itself identifies a week, so a DOT-only answer necessarily has week-level uncertainty. The Monday anchor makes the estimate consistent but should not be read as a measured manufacture day. A day-specific date is only as reliable as the source that provides it. If the code is damaged or unclear, verify it before relying on an interpretation.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The DOT marking appears on a tire sidewall and is part of its identification information. The last four digits of a modern date code identify the production week and year. A tire may show the full date code on one sidewall only; if the visible side ends before the date digits, inspect the opposite side carefully. Do not confuse other letters and numbers in the identification string with the final date code.",
      "The optional manufacture-date input is intended for a reliable exact date, not a guess. The value must match the week decoded from the four digits. If no exact date is available, leave all three fields blank and use the explicitly identified Monday estimate. If the fields are partially filled, finish the date or clear it before calculating.",
      "The week numbering used by the parser follows ISO week dates. In this system, week one is the week containing January 4, and weeks begin on Monday. This convention is documented because other ways of numbering weeks can differ around New Year. The example code 2319 maps to week 23 of 2019, which does not cross a year boundary.",
      "No tire receives a safe, unsafe, good, or bad label from this result. The tool does not inspect tread, damage, pressure, storage, vehicle fit, or manufacturer limits. It does not recommend replacement after a fixed number of years. For tire-specific guidance, consult the vehicle or tire maker and seek an inspection where appropriate.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "The tire age tool uses the site's shared calendar age engine, but its start date comes from a DOT week rather than a person's birthday. The chronological age calculator uses the same calendar interval rules for a birth date and comparison date. The shared arithmetic keeps month and day handling consistent while the pages explain their different inputs.",
      "The online age calculator is designed for a person's date of birth, and the age difference calculator compares two people. These tools should not be used to interpret tire codes. Likewise, the tire calculator does not provide human age or other equipment condition conclusions. Each page has a narrow, labelled purpose.",
      "The tire age page links to the homepage and related calculators through its More Calculators area. Other tool pages link back to the main directory and one another. Internal navigation helps visitors discover the site's date tools while preserving the distinction between an age calculation and a vehicle or tire inspection.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "A user may consult the calculator when checking a tire's date marking, documenting a purchase, or learning how week and year digits are interpreted. The output can help organize a question for a seller, service center, or manufacturer. It should be treated as a date calculation rather than a recommendation about use.",
      "When speaking with a professional, provide the full DOT identification information and explain whether the optional manufacture date came from documentation or an estimate. A calculator anchored to Monday may differ from an age counted from the exact production day. The distinction is small in some cases but important for transparency.",
      "For decisions about use, storage, inspection, or replacement, review the vehicle or tire manufacturer's guidance. Requirements can vary by tire model, vehicle, service conditions, and jurisdiction. This page intentionally avoids a fixed-age rule and cannot account for physical condition or all relevant product information.",
      "If the date code cannot be found, is worn, or does not match the expected four-digit format, do not invent digits. Ask a qualified tire professional or the manufacturer to identify the marking. A valid calculation depends on a correct code, a correct age-on date, and an accurate optional manufacture date if one is supplied.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "Use the online age calculator for a person's age on a calendar date, or the chronological age calculator for total days and weeks plus next-birthday details. The age difference calculator compares two birth dates. The school age calculator provides an editable cutoff and minimum-age comparison without making grade-placement claims.",
      "The lunar age calculator shows standard calendar age alongside separate average-based lunar estimates. The Korean age calculator compares international age with traditional counting age and explains their labels. The baby age calculator focuses on weeks, months, and an optional corrected-age comparison. All are linked from the homepage tool directory.",
      "Choose a calculator based on the information you have and the question you want answered. A tire week code is not an exact manufacture date, a lunar average is not a calendar conversion, and a cultural counting convention is not necessarily an official age. Each page explains its inputs and limitations so results remain in context.",
    ],
  },
] satisfies CalculatorArticleSection[];
