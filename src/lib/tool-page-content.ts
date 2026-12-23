import type { CalculatorArticleSection } from "@/components/calculator-page";

export const chronologicalPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "Chronological age is the amount of calendar time between a person’s date of birth and a selected comparison date. This chronological age calculator reports the interval as completed years, completed months, and remaining days. It also provides total days lived, complete weeks plus remaining days, the next birthday, the number of days until that birthday, and the weekday on which the person was born. Each value answers a slightly different question about the same pair of calendar dates.",
      "The calculator uses the current local calendar date as its comparison date. Its headline age follows calendar boundaries rather than a rough year-length estimate. A person born on the fifteenth reaches a whole month on the fifteenth of a later month, while a date on the thirty-first is clamped when the target month is shorter. This makes the displayed age readable in ordinary calendar terms and keeps total-day counting distinct from the years-months-days breakdown.",
      "Chronological age is not a measurement of biological age, development, health, maturity, or capability. It describes elapsed time since birth according to the date entered. If a form or professional process defines age differently, follow that process’s definition. The calculator is intended for clear date arithmetic, not as a substitute for clinical, legal, educational, or other specialized advice.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "A detailed age breakdown is useful when a whole-number age does not answer the question. Years, months, and days make it easier to describe an interval close to a birthday, record a precise age for a timeline, or compare the elapsed time between a birth date and today. The result view groups those values into clear cards and includes the birth date and comparison date used, so the numbers are not detached from their inputs.",
      "The additional totals are deliberately separate. Total days lived is a date difference, and total weeks plus remaining days expresses that same day count in seven-day groups. The next-birthday details look forward to the next anniversary, while the weekday identifies the day of the week corresponding to the entered birth date. None of these values is inferred by multiplying the year count by 365.25 or by treating every month as thirty days.",
      "The calculator stays editable after the first calculation. If a date was mistyped, changing any input triggers a new result without a page reload. A date of birth later than the comparison date produces a friendly validation message rather than a negative age. The leap-day convention is stated beside the calculator so users know how a February 29 birthday is handled in non-leap years.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the date of birth using the separate Day, Month, and Year fields. Confirm the month and day against the original record before calculating, especially when the source document uses an unfamiliar numeric format. Choose Calculate Chronological Age to open the result within the same calculator view. The birth-date fields remain available in that view, and changing one immediately refreshes the age, totals, next birthday, and weekday.",
      "The comparison date is today’s local calendar date; it is displayed with the result as “Age on” so the reference point is explicit. Check that the date of birth is not in the future relative to that date. If the result is unexpected, first verify each input and then consider the leap-day convention. The calculator uses February 28 as the birthday in non-leap years for a person born on February 29.",
      "Read the age cards as calendar components, not as a decimal fraction of a year. For example, 4 years, 2 months, and 3 days is not the same kind of expression as 4.2 years. The total-days value is the elapsed day count, and the weeks value groups that count into complete seven-day periods. The days-until-birthday value is a forward interval and should never be negative.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "The age engine first validates both dates against the Gregorian calendar. It finds the difference in calendar months between the birth date and the comparison date, then checks whether the candidate anniversary in that target month would pass the comparison date. If it would, one month is removed. The remaining whole months are divided into completed years and leftover months; remaining calendar days are counted from the last clamped month boundary.",
      "Adding a month preserves the original day when that day exists in the destination month. If it does not exist, the operation uses the final day of that month. That is why January 31 plus one calendar month reaches February 28 in a non-leap year, not a fictional February 31. For leap-day birthdays, the same clamped rule reaches February 28 in a non-leap year. The page uses this convention consistently for age and next-birthday calculations.",
      "Total days are counted with an integer Gregorian calendar-day ordinal. No time of day, timezone conversion, or millisecond duration is included. Complete weeks are calculated from the total day count using groups of seven days, with any remainder shown separately. The next birthday is found by constructing the anniversary in the current year and moving forward one year if that date has already been reached.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "A simple way to understand chronological age is to move forward from the birthday in three steps. Count as many complete anniversaries as possible without going past today. From the last anniversary, count complete calendar months without crossing today. The final distance, measured in whole calendar days, is the remaining day value. Those three steps create the age cards.",
      "For a separate total, count the calendar-day boundaries between the birth date and today. Divide that whole-number count by seven to get complete weeks and a remainder. The remainder is between zero and six because a week contains seven days. This conversion is exact for the chosen dates; it does not estimate a week count from the year or month values.",
      "To find the next birthday, apply the birthday’s month and day to the current year using the page’s clamping convention. If that anniversary is today or has already passed, apply the same rule to the following year. Count the calendar days from today to that next anniversary. Because the target date is selected after today, the days-until value is zero or positive.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "For a birth date of June 15, 1990 and a comparison date of December 15, 2026, the age is 36 years, 6 months, and 0 days. The two dates are 13,332 calendar days apart. That total is 1,904 complete weeks with 4 days remaining. Since June 15, 2026 has already passed, the next birthday is June 15, 2027; from December 15, 2026, it is 182 days away.",
      "For someone born on February 29, 2000, the selected non-leap-year birthday convention places the 2026 anniversary on February 28. On February 28, 2026, the age is therefore 26 years, 0 months, and 0 days. The convention also applies when calculating a next birthday. In a leap year the actual February 29 date is used; in a non-leap year the anniversary is February 28.",
      "A birthday on a month-end date demonstrates why the tool clamps months. When a January 31 date is advanced by one month, February has no thirty-first day, so the anniversary lands on the final valid February date. Similarly, a date after that month boundary may have a remaining day count even though the next numbered day in the original month does not exist in the shorter month.",
      "A weekday is computed from the entered calendar date, not guessed from a remembered birthday. June 15, 1990 was a Friday. If a date is mistyped by one day, the weekday and every elapsed-time value may change, so use the displayed inputs to confirm the calculation before relying on it.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Valid dates are essential. The calculator rejects impossible dates such as February 30 and reports an error for a birth date later than the comparison date. The result is recomputed whenever an input changes after calculation, and an invalid intermediate input clears the previous result rather than leaving a stale age that appears current.",
      "Calendar arithmetic avoids common approximation errors. It uses Gregorian leap-year rules and real month lengths. Total days are calculated by comparing integer calendar-day ordinals, not by dividing milliseconds or by assuming that every year contains 365.25 days. The browser’s local date supplies the comparison day; the birth date itself is treated as a date-only value without a clock time.",
      "Unit tests check ordinary anniversary arithmetic, a leap-day birth, a month-end transition, future-date validation, the 13,332-day example, and the next-birthday details. The leap-day rule is part of the product convention rather than a universal legal definition. If an organization requires a different birthday convention, use its stated rule instead of assuming this page overrides it.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "“Total days lived” means the number of calendar days between the birth date and the comparison date. The starting date is not counted as an extra elapsed day, so a date compared with itself has a total of zero days. This is the ordinary date-difference convention used by the calculator. It is not an inclusive count of every date name touched by an interval.",
      "“Total weeks + days” converts only the total day count: complete weeks are the integer number of seven-day groups, and remaining days are what is left. It is not the same as counting calendar weeks on a planner, where a partial week can cross a Sunday boundary. Both descriptions can be useful, but they answer different questions.",
      "The weekday result uses the Gregorian calendar representation for the date supplied. The calculator does not infer a birth time, a location, or a time zone. A date-only calculation cannot determine the exact number of hours lived because that would require additional information about time of birth and the applicable clock rules.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "Chronological age is related to, but distinct from, biological age and developmental age. Chronological age is a date calculation. Biological and developmental concepts may use health observations, assessments, or context that are not present in a birth date. This page reports no medical conclusion and should not be used to infer fitness, health status, or a person’s abilities.",
      "A chronological age can also be compared with another person’s age, which is the purpose of the age difference calculator. Baby corrected age uses a due-date reference in a particular context and is presented separately on the baby age calculator. School-age checks compare age on a selected cutoff date with a minimum age selected by the user. Each is a different question and needs its own inputs.",
      "The same date pair can be described as calendar years, months, and days or as an integer total of days. Those outputs are connected but not interchangeable by a fixed conversion because calendar months vary in length and leap days occur only in certain years. Keep the requested unit in mind when sharing or recording a result.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "An exact chronological age can help with personal timelines, birthday planning, diary entries, family-history notes, and simple date comparisons. It can also help explain how far someone is from an upcoming birthday or how an elapsed interval divides into weeks and days. The calculator makes those arithmetic details visible without requiring a manual count through every month.",
      "For forms, check the instructions before copying a result. A form may request age as of a particular date rather than today, or may define how to handle leap-day birthdays. This page uses today as its comparison date and February 28 as a non-leap-year anniversary for February 29 births. A different official convention should take precedence where explicitly required.",
      "Researchers and writers can use a weekday or total-day count to verify a timeline, provided the date system and source are appropriate. Historical dates may have been recorded under calendar systems different from the modern Gregorian calendar. This calculator does not convert calendar systems or verify source records, so confirm those details independently for historical work.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "A chronological age is one useful view of elapsed calendar time. For a comparison between two people, use the age difference calculator, which orders the dates and never returns a negative interval. For a baby’s actual and due-date-corrected age, use the baby age calculator. For an age measured against an eligibility cutoff, use the school age calculator and enter the rule that applies to your location.",
      "These tools are separate because their questions are different. The chronological age calculator includes total lived days, weeks, the next birthday, and weekday of birth. Age difference reports the interval between two birth dates. Baby age includes weeks and an optional corrected-age view, while school age checks a user-selected minimum on an editable cutoff date. Return to the homepage to browse the complete tool directory.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const ageDifferencePageContent = [
  {
    id: "age-between-two-dates",
    title: "Age Calculator Between Two Dates",
    paragraphs: [
      "This age calculator between two dates finds the exact calendar interval between two birth dates. Enter both dates and it shows who is older, plus the gap in completed years, months and days and the total number of days between the dates.",
      "For example, birth dates of 10 March 1985 and 15 June 1990 are 5 years, 3 months and 5 days apart, a total of 1,923 days. Reversing the order of the two dates changes only the older-person label, never the size of the gap.",
    ],
  },
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "An age difference calculator compares two dates of birth and expresses the interval between them as completed years, completed months, and remaining days. It also shows the elapsed total in calendar days. The earlier birth date belongs to the older person. The calculation sorts the dates before subtracting, so reversing the order of the two inputs changes the older-person label but never creates a negative age difference.",
      "Enter Person A’s date and Person B’s date in the labelled Day, Month, and Year fields. After calculation, the result identifies which person was born earlier, shows the non-negative interval, and repeats both birth dates. The inputs stay editable; changing either date recalculates the age difference instantly without a page reload. If both dates match, the result explains that the people share the same birth date.",
      "This tool measures the calendar interval between the two supplied dates. It does not assess how similar people are, predict relationships, or determine eligibility for a service. Its purpose is the arithmetic comparison. Review the date order and the displayed person labels before using the result in a note, form, or conversation.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "The key benefit is a stable result regardless of entry order. People often subtract birth years and stop, but that can miss whether the younger person’s birthday has happened within the year and can ignore the month-end boundary. This calculator orders the dates chronologically and calculates a full calendar interval, making the displayed years, months, and days more informative than a simple difference between year numbers.",
      "The total-day value offers a second comparison. It counts calendar days between the two dates and is calculated independently from the age components. A total-day count can be helpful when a task asks specifically for days, while the calendar breakdown is easier to interpret as an age gap. Neither is rounded to a decimal year or estimated from an average year length.",
      "The calculator also treats edge cases explicitly. A date later than today is rejected as a future birth date. An impossible date receives a validation message. If the birth dates are equal, the result is zero and says both people share the same birth date. These behaviors prevent a negative number or an ambiguous older-person label from being presented as a valid result.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the first birth date under Person A and the second under Person B. Use the separate labels to avoid swapping day and month when copying dates from a source that uses a different notation. Select Calculate Age Difference. The result calls the person with the earlier birth date older and gives the interval from that earlier date to the later date.",
      "Check both dates in the result’s “Inputs used” line. If you notice a mistake, edit the corresponding date field. Once a result exists, a complete valid update recalculates automatically. If a field is temporarily empty while you are correcting it, the old result is cleared and a prompt asks for both complete dates; it is not left on screen as though it still matched the edited inputs.",
      "The result is always non-negative. If Person B was born first, Person B is identified as older and the calculation starts from Person B’s date. If Person A was born first, Person A is identified as older. If the dates match, neither is older. This ordering is part of the calculator’s method, not a judgment about either person.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "First validate each birth date against the calendar and confirm that neither is after today. Compare the dates as calendar-day ordinals to determine their order. The earlier date becomes the start date and the later date becomes the end date. Then use the same clamped-month age engine as the online age calculator to count complete months without passing the end date.",
      "The full-month count is divided into years and leftover months. The candidate date after adding those complete months is clamped if the target month is shorter than the source day. The remaining interval is counted as calendar days from that candidate to the later birth date. Total days are counted separately between the two dates, with no time-of-day or timezone contribution.",
      "For the test dates March 10, 1985 and June 15, 1990, the earlier date is March 10, 1985. Five complete years reach March 10, 1990, three complete months reach June 10, and five days reach June 15. The result is therefore 5 years, 3 months, and 5 days. The total date difference is 1,923 days.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "Think of the age gap as a walk forward from the older birth date to the younger birth date. Count complete anniversaries first. From the latest anniversary, count complete calendar months. Count the leftover days at the end. Because the walk always moves forward from the older date, each part of the result stays zero or positive.",
      "A plain subtraction of years can be a useful starting estimate but is not the final answer. If the younger person’s birth month and day occur before the older person’s birthday in that year, another full year has not elapsed. The month-and-day portion also depends on the lengths of the months crossed. The clamped-month method resolves both checks using actual calendar dates.",
      "Total days are the calendar-day count between the two dates. They do not have to equal the year count multiplied by 365 plus the month count multiplied by 30. Leap years and month lengths change the true number. Use the displayed day total when a request is explicitly about days, and use the years-months-days values when it asks for a conventional age gap.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "For Person A born March 10, 1985 and Person B born June 15, 1990, Person A is older. Five years from the earlier date reaches March 10, 1990. Three more calendar months reach June 10, followed by five days to June 15. The result is 5 years, 3 months, 5 days, and 1,923 days apart.",
      "If the same two dates are entered in reverse order, the earlier birth date still identifies the older person and the displayed duration remains unchanged. Input order only swaps where Person A and Person B are shown; it does not change the elapsed years, months, or days.",
      "If two people share the same birth date, the result is zero years, zero months, zero days, and zero total days. The interface says they share the same birth date rather than claiming that one is older. A zero interval is valid and should not be replaced with a fabricated one-day difference.",
      "Dates close to month ends show why a calendar method matters. When adding a month would land on a day that the target month does not contain, the intermediate date uses that month’s last day. The remaining days then begin from that valid boundary. This convention is applied consistently when either person’s date falls on a long-month day.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Accuracy depends on entering the correct dates and preserving the order of each field. Day, Month, and Year are separate inputs so that the number 04 cannot be mistaken for either April or the fourth day without a label. The result repeats Person A and Person B’s dates, allowing a quick visual check before sharing the comparison.",
      "The date engine uses Gregorian leap-year rules and each month’s actual length. It counts whole calendar days using an integer date ordinal, not a millisecond duration, a timezone conversion, or a 365.25-day estimate. The clamped-month rule ensures that advancing from a day such as the thirty-first results in a valid target date.",
      "Unit tests cover the requested 1985-versus-1990 example, including the 1,923-day total, as well as leap-day and month-end behavior in the shared engine. Future birth dates are rejected. The older person is determined only by which date is earlier, and the interval is then computed in that forward direction to prevent negative results.",
      "A useful manual check is to reverse the two inputs and confirm that the elapsed values remain the same while the older-person label swaps. If the result changes in size, inspect the dates for a transcription error. A consistent ordered calculation should give the same duration for either entry order.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "“Older” refers to the person whose entered date of birth is earlier on the calendar. It does not refer to height, maturity, seniority, experience, or any other personal characteristic. The labels A and B are used only to preserve the identity of the two input fields. If the dates match, neither field is treated as earlier.",
      "The years-months-days breakdown is a calendar interval. A month may contain a different number of days than the next month, and a year may contain a leap day. Total days therefore provide a separate elapsed-day measure rather than a conversion of the displayed components by fixed multipliers.",
      "The calculator compares dates only. It does not ask for birth times, locations, or time zones, because those values are unnecessary for a calendar age difference. For a precise difference in hours or seconds, a date-only tool is not sufficient; that task requires time-of-day information and a defined time zone for each event.",
      "The comparison remains stable as the current date changes because it measures one birth date directly against the other. Today is used only to reject a date of birth that has not occurred yet. It does not add days to the age gap or change which person is older. Recheck the two displayed dates whenever a result is copied into another document.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "An age difference is related to each person’s chronological age but is not the same as either individual age. Each chronological age compares one birth date with a reference date, often today. The age-difference calculator instead compares the two birth dates directly. This distinction keeps the result independent of today once both dates are valid.",
      "The interval can be useful when comparing siblings, partners, friends, colleagues, or characters in a timeline. The number itself does not describe the relationship or imply that two people are more or less compatible. It simply reports elapsed calendar time between their births.",
      "If a decision depends on a formal age gap, check the governing rule and its reference date. A policy may use completed whole years, a date-specific cutoff, or another definition. This page reports a conventional calendar interval and does not interpret laws, program requirements, or institutional policies.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "People use age differences for personal notes, birthday planning, family records, fictional character timelines, and simple comparisons. A years-months-days result can be easier to communicate than subtracting two year numbers, especially when the dates are separated by a birthday boundary or by months with different lengths.",
      "A total-days count can help verify a date timeline or answer a question specifically phrased in days. Keep the start and end dates visible with the number so readers understand exactly which interval was measured. If a source date is uncertain, the calculation cannot resolve that uncertainty; confirm the dates before relying on the output.",
      "For school or service eligibility, do not assume that an age difference alone answers the policy question. Use the relevant cutoff date and minimum-age rule. The school age calculator lets users enter their own cutoff and selected minimum age, while this page remains focused on comparing two birth dates.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "The chronological age calculator reports one person’s age, days lived, weeks, next birthday, and birth weekday. The baby age calculator adds weeks and an optional due-date corrected age. The school age calculator evaluates age on an editable cutoff against a minimum selected by the user. Each page uses the shared calendar engine but answers a distinct question.",
      "Use the homepage to browse the complete directory, or follow a related tool link below. The age difference result remains a non-negative comparison and does not change into an individual age simply because the inputs are entered in a different order.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const babyPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The baby age calculator describes elapsed calendar time from a baby’s birth date to an age-on date. It presents actual age as completed months and remaining days, and also groups the total day count into complete weeks plus leftover days. These two views answer common questions in different units: months and days follow the calendar, while weeks and days use exact seven-day groups.",
      "An age-on date can be changed to review a past date or another date of interest. The default is today, and the result displays the selected age-on date beside the birth date. If either date is edited after calculation, the result updates immediately. A birth date later than the age-on date is rejected with a friendly message rather than producing a negative age.",
      "A due date is optional. When provided, the calculator can display corrected age next to actual age. In this context corrected age is measured from the entered due date to the age-on date, while actual age is measured from the birth date. If the due date is later than the age-on date, the result says “Not yet due” and does not display a negative corrected age.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "The months-plus-days display preserves familiar calendar units. A baby born on the first of a month does not have a fixed number of days in every calendar month, so a calendar age should not be derived by dividing total days by thirty. The shared age engine counts complete clamped calendar months and then the remaining dates. The result therefore reflects the specific months crossed by the interval.",
      "The weeks-plus-days display is useful when someone asks for a baby’s age in weeks. It begins with the exact total-day difference, counts complete groups of seven days, and shows the remainder from zero to six. It does not estimate weeks from the number of months. For example, 105 elapsed days equal 15 complete weeks and zero remaining days.",
      "The optional due-date field is kept separate from the birth date and age-on date. Leaving all three due-date parts blank omits the corrected-age result. Entering only part of a due date prompts for a complete date or asks the user to clear the field. This avoids silently interpreting incomplete input as a real date.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the date of birth in the first field group. Confirm the day, month, and year rather than copying an unlabeled date string. The Age on group defaults to today and is editable, so the calculator can report age on a specified earlier date. Press Calculate Baby Age to see the actual age and, if entered, the due-date comparison.",
      "To request a corrected age, enter the expected due date in the optional group. The calculator requires a complete valid date; to skip the corrected-age result, leave the day, month, and year blank. If the due date is after the selected age-on date, the page displays “Not yet due.” If the due date is on or before that date, the interval from due date to age-on date is shown as corrected age.",
      "The result lists the birth date, age-on date, and due date used, or clearly says that no due date was entered. After the first calculation, edit any field to refresh the result without a page reload. If a date becomes invalid while editing, the old result disappears until the inputs form a valid combination again.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "Actual age uses the same clamped-month calendar method as the homepage age calculator. First, the engine counts complete months between the birth date and age-on date. If adding that many months would pass the age-on date, one month is removed. It then splits the completed months into full years and leftover months, and counts the remaining calendar days from the last valid month boundary.",
      "Total days are counted as an integer difference between the two Gregorian calendar dates. Complete weeks are the whole number of seven-day groups in that count, and remaining week-days are its remainder. For 105 total days, the calculation is 15 complete weeks and zero days. No millisecond duration, time-zone conversion, or average-year constant is used for these headline age values.",
      "When a due date is entered, the corrected-age interval begins at the due date and ends at the age-on date. If the due date is later, there is no non-negative elapsed interval to report, so the UI states “Not yet due.” A due date earlier than birth is rejected because it cannot describe an expected delivery date for this baby under the calculator’s definition.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "Think of actual age as a calendar walk from birth to the selected age-on date. Move forward through full birthdays first, then full months, then leftover days. Separately count every elapsed date boundary to get total days. Divide that whole-day count into complete weeks and leftover days when you want a weeks-based expression.",
      "Corrected age uses a different starting point only when a due date is supplied and has arrived by the age-on date. The baby’s actual age still starts at birth. Corrected age starts at the entered due date. This is why the page shows the two values under separate labels rather than replacing actual age with corrected age.",
      "If the due date has not yet arrived by the selected age-on date, the corrected-age interval would point backwards. Instead of subtracting in a way that could display a negative age, the calculator uses the explicit “Not yet due” status. If the due date is omitted, no corrected-age comparison is shown at all.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "For a baby born September 1, 2026 and measured on December 15, 2026, the calendar age is 3 months and 14 days. The two dates are 105 days apart. Dividing 105 into complete seven-day groups gives 15 weeks and 0 days. These values are shown together so a reader can use the format that matches the question.",
      "If the same baby has an entered due date of December 20 and the selected age-on date is December 15, the due date is later. The actual age remains available, while corrected age is labelled “Not yet due.” There is no negative corrected-age number. When the age-on date is changed to December 20 or a later date, a non-negative corrected-age interval can be calculated.",
      "If no due date is relevant or available, leave that optional group empty. The calculator will still show months and days, weeks and days, and the total-day count. It will also state in the result inputs that no due date was entered, making the absence of a corrected-age value clear rather than ambiguous.",
      "A date such as January 31 illustrates the calendar-month rule. The next clamped month boundary is the final day of February, not a nonexistent February 31. This matters for month-based age values even when the week count is straightforward, because weeks are based on total elapsed days rather than month labels.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "Accurate input is important because changing a birth date or age-on date changes both the calendar breakdown and total days. Day, Month, and Year are separate labelled fields. The calculator rejects impossible combinations such as February 30 and reports an error if the birth date is later than the selected age-on date. It does not leave an outdated result visible after an invalid edit.",
      "Leap years and month lengths are handled by Gregorian date rules. The month calculation clamps a day that does not exist in the target month to that month’s final day. Week totals are calculated from the exact integer day difference. No multiplication by 365.25 and no millisecond division is used for the headline date result.",
      "The September 1, 2026 to December 15, 2026 example gives 3 months, 14 days, 105 total days, and 15 weeks with no remainder. The method also handles future birth dates, due-date-not-yet-reached behavior, and shared leap-day/month-end logic. Verify that the person entered the intended source date.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "Actual age and corrected age are labels for two different date intervals in this interface. Actual age runs from the birth date. Corrected age, when shown, runs from the supplied due date. The due-date field is optional because not every user needs or has a due date for the comparison they are making.",
      "A total-days count treats the birth date as the starting boundary, not as an additional elapsed day. Comparing a date with itself gives zero. Complete weeks are formed from that difference; a partial week is shown as remaining days. The weeks display is not a count of calendar weeks beginning on a particular weekday.",
      "The calendar method reports elapsed dates only. It does not include birth time, location, a medical history, or gestational details beyond the due date a user chooses to enter. The result should not be interpreted as a diagnosis, a growth assessment, or a recommendation about feeding, treatment, or developmental milestones.",
      "Month values on the baby age card are total completed calendar months, not the month remainder after converting to years. A child who is fifteen months old therefore appears as fifteen months, not three months. This is intentional for the baby-specific format requested here. The underlying age engine still retains the familiar year-month-day breakdown for other calculators.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "Baby age relates to chronological age because both are based on time from a date of birth. The baby calculator adds week-based display and an optional corrected-age comparison. A chronological age calculator can add total days, the next birthday, and weekday of birth. A school age calculator asks a different question about age on a cutoff date and a user-selected threshold.",
      "Corrected age is sometimes discussed for babies born before their expected due date, but the appropriate interpretation depends on professional context and local practice. This page performs only date arithmetic from the dates entered. It does not decide whether corrected age should be used for a particular health or development decision.",
      "The due date is a reference point, not a second birth date. If it lies after the selected age-on date, the calculator cannot report time since that point yet and displays “Not yet due.” If a user enters a date before birth, the page flags it rather than silently treating that interval as meaningful corrected age.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "Families may use a baby age calculator to organize personal notes, follow dates between check-ins, or answer a request for age in months or weeks. Keeping the birth date, age-on date, and any due date visible with the result can help prevent an interval from being copied without its reference point.",
      "The months-and-days expression is suitable for questions phrased in calendar age, while weeks-and-days is useful when the requested unit is weeks. The output shows both rather than assuming one format applies to every situation. For a record that requires a particular rounding rule, follow that record’s instructions and verify how it defines the measurement date.",
      "Health, development, and care decisions should be discussed with a qualified professional who knows the baby’s circumstances. A calculator can count calendar intervals but cannot evaluate growth, symptoms, medical history, or an individual care plan. Treat this page as a date tool, not a medical assessment.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "The chronological age calculator provides one person’s years, months, days, total days, total weeks, next birthday, and birth weekday. The age difference calculator compares two birth dates and identifies who is older. The school age calculator measures exact age on a cutoff date and tests a minimum age selected by the user.",
      "All three related tools share calendar-date principles while keeping their outputs specific. Choose the age difference tool for two people, the chronological tool for a fuller single-person date summary, or the school tool for a configurable cutoff comparison. Visit the homepage to return to the complete set of planned calculators.",
    ],
  },
] satisfies CalculatorArticleSection[];

export const schoolPageContent = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "The school age calculator finds a child’s exact calendar age on a cutoff date selected by the user. It then compares completed years with a minimum age selected in the form and reports whether that minimum is met. The cutoff date begins with September 1 as a convenient editable default, not as a universal school-entry rule. Requirements vary among countries, states, districts, schools, and programs.",
      "Enter a birth date, review or change the cutoff date, and choose a minimum age in whole years. The result gives years, months, and days on that cutoff date, plus a direct met-or-not-met comparison. It repeats the birth date and cutoff date used. Editing any input after calculation updates the result immediately, so users can compare different dates or age thresholds without reloading the page.",
      "This calculator does not assign a grade, predict admission, or make a placement recommendation. It only reports elapsed calendar age and compares completed years against the age selected by the user. A school or education authority may apply additional policies, documentation requirements, exceptions, or local rules that cannot be represented by this simple date calculation.",
    ],
  },
  {
    id: "benefits",
    title: "Benefits",
    paragraphs: [
      "An editable cutoff is essential because there is no single school-entry date that applies everywhere. A September 1 default makes the form ready to use while keeping the date visible and changeable. Users can replace it with a local date supplied by a school, district, government office, or program. The interface explicitly reminds users to check the applicable rule rather than treating the initial value as authoritative.",
      "The exact age is shown in years, months, and days rather than as an approximate decimal. This helps distinguish a child who has already completed a birthday from one whose birthday falls shortly after the cutoff. The age threshold is also user-selected, which makes the comparison transparent: the result reports the value chosen and whether completed whole years meet it.",
      "The calculator is designed to avoid unsupported grade-placement claims. It does not infer a school year, grade, readiness level, or admission outcome from age alone. It presents a date-based comparison that can help a user ask a more informed follow-up question with the correct local authority.",
    ],
  },
  {
    id: "guide",
    title: "Guide",
    paragraphs: [
      "Enter the child’s birth date in the first group. The second group starts at September 1 of the current year and can be edited in Day, Month, and Year fields. Confirm that the cutoff corresponds to the date used by the relevant school or program. Then select the minimum age in whole years and choose Check School Age.",
      "Read the result as an age on the selected cutoff date, not necessarily the child’s age today. The minimum-age status compares completed years with the chosen threshold. For example, a child who is 4 years, 11 months, and 29 days old on the cutoff has not completed five years. The calculator does not round partial years upward.",
      "If you change the birth date, cutoff date, or minimum age after calculation, the result updates immediately. If a date field is incomplete or invalid, the calculator clears the previous result and gives a correction message. This prevents a status from remaining visible after its underlying inputs have changed.",
    ],
  },
  {
    id: "formula",
    title: "Formula",
    paragraphs: [
      "The age engine validates both dates and calculates the calendar interval from birth to cutoff. It counts complete calendar months, clamps month-end dates when necessary, and expresses the total as completed years, remaining months, and days. The birth date must not be later than the cutoff date; otherwise, the page reports that the dates need correction instead of showing a negative age.",
      "The minimum-age comparison uses the completed years component. If the result has at least as many complete years as the selected minimum, the status is “Minimum age met.” If not, it is “Minimum age not met.” Additional months or days do not round a child up to the next whole year, because the threshold in this tool is explicitly selected in whole years.",
      "The cutoff is an input rather than a constant in the calculation. The default value only helps users begin. The calculator does not encode country, state, district, school, or academic-year rules. A reliable comparison depends on entering the exact date that the applicable authority specifies.",
    ],
  },
  {
    id: "simple-formula",
    title: "Simple Formula",
    paragraphs: [
      "First count how much calendar time passes from the birth date to the cutoff date. Complete birthdays make up the year value; complete months after the last birthday make up the month value; the remaining interval makes up the day value. The calculator compares the completed years with the minimum age selected on the page.",
      "A minimum age of five means five full years must have elapsed by the cutoff. Being only a few days short of a fifth birthday does not meet that selected minimum under this calculation. A child who is exactly five years old on the cutoff does meet a five-year minimum. The comparison is visible so users can see how the status was determined.",
      "The calendar method respects the actual dates crossed. It does not calculate age by dividing milliseconds, assuming a 365.25-day year, or turning a partial year into a fraction and rounding it. This keeps the displayed result tied to the cutoff date the user supplied.",
    ],
  },
  {
    id: "examples",
    title: "Examples",
    paragraphs: [
      "Suppose the birth date is August 31, 2021 and the cutoff is September 1, 2026. On the cutoff date the child is 5 years, 0 months, and 1 day old. With a selected minimum age of five, the calculator reports that the minimum age is met. If the user selects six instead, the exact same age does not meet that higher minimum.",
      "Now consider a child born on September 2, 2021 with a September 1, 2026 cutoff. The birth date comes after the cutoff date, so the selected interval would point backwards. The calculator reports a friendly date error rather than showing a negative age. The user can choose the correct cutoff year or date if the relevant policy specifies a later one.",
      "If the local rule uses August 31 rather than September 1, replace the default cutoff with August 31. The result updates using that date. This example demonstrates why the initial September 1 value must not be treated as a universal policy: even a one-day difference can matter near a birthday.",
      "If the cutoff is in a later year, it can be entered directly. The cutoff itself is allowed to be a future date because it may represent an upcoming policy date. What must not occur is a birth date after that selected cutoff, since the calculator would not have a non-negative age interval to report.",
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    paragraphs: [
      "The calculator uses the date values exactly as entered and verifies that each is a real Gregorian calendar date. A day such as February 30 is invalid. If the birth date is later than the cutoff, the result is replaced with a friendly error. The cutoff may be past or future; its role is to define the date on which age is measured.",
      "Calendar years, months, and days are calculated with actual month lengths and leap-year rules. Adding a month to a date whose day is not present in the destination month uses the last valid day of that month. The engine counts integer calendar-day ordinals and does not divide millisecond durations or use 365.25 as a year length.",
      "Unit tests check the age-on-cutoff calculation and whether a selected minimum is met, alongside the shared leap-day and month-end cases. A test can verify the arithmetic but cannot verify that the entered cutoff reflects local policy. Confirm that date with the school or authority responsible for the decision.",
    ],
  },
  {
    id: "details",
    title: "Details",
    paragraphs: [
      "The threshold control offers minimum ages in whole years. The selected value is shown with the result, so the status is understandable without guessing which option was chosen. The comparison is a date calculation only; it does not assess readiness, learning needs, school availability, or any other factor considered by an education provider.",
      "The September 1 date is only a starting default and is labelled as such. It is not stored as a universal requirement. Users should replace it when local guidance identifies a different cutoff. Some systems use a date in a different month, different rules for different programs, or administrative exceptions not represented in this tool.",
      "If the birth date is later than the cutoff, the calculator asks for a valid chronological interval. It does not invent a negative age or say that a child is a negative number of days old. For age at a date before birth, select an appropriate later cutoff or consult a separate date-planning tool.",
      "A future birth date is not accepted as an actual date of birth, even if the cutoff selected is later. The calculator reports a friendly error instead. A future cutoff remains valid because schools often publish an upcoming eligibility date; it is the birth date, not the cutoff, that must already have occurred.",
    ],
  },
  {
    id: "relationships",
    title: "Relationships",
    paragraphs: [
      "School eligibility often depends on the relationship between a birth date and an official cutoff date. The selected minimum age is another input to that comparison. These three values—birth date, cutoff date, and minimum age—are shown together in the tool so the result can be checked against the policy being applied.",
      "The school age calculator is related to a general chronological age calculator, which reports a person’s age as of today and adds totals such as weeks and days. It is also related to an age difference calculator, which compares two birth dates. Neither related tool determines school placement; each answers a different date question.",
      "A met minimum-age result does not guarantee enrollment or establish a grade. Authorities may consider residency, records, application dates, assessments, capacity, or other criteria. The calculator deliberately avoids grade-placement claims and only states whether the user-selected whole-year threshold has been reached by the date entered.",
    ],
  },
  {
    id: "applications",
    title: "Applications",
    paragraphs: [
      "Families may use the calculator to check a date against an age threshold mentioned in school information, registration documents, or program materials. Administrators may use it for an initial arithmetic check when reviewing dates. In all cases, the important step is to enter the cutoff and minimum age that the relevant authority actually provides.",
      "The result can help prepare a question for a school office: it shows the exact age on the date and the comparison threshold that was selected. If the status differs from an official answer, verify the date format, local cutoff, and rule wording. The calculator cannot resolve conflicting policy documents or provide an official eligibility decision.",
      "Do not use the result to make assumptions about grade level, academic readiness, or a child’s capabilities. Those decisions involve information beyond a birth date. This page limits itself to calendar age and a user-defined minimum, leaving placement and program decisions to the responsible school or authority.",
    ],
  },
  {
    id: "more-calculators",
    title: "More Calculators",
    paragraphs: [
      "For a full personal age summary, the chronological age calculator reports total days, weeks, the next birthday, and birth weekday. To compare two people, the age difference calculator sorts their birth dates and shows a non-negative interval. The baby age calculator reports months and weeks and supports an optional due-date corrected-age comparison.",
      "These related tools reuse calendar-date principles but do not share school-specific assumptions. Return to the homepage for the full tool directory. The school age calculator remains configurable: select the local cutoff and minimum age instead of relying on a built-in regional rule.",
    ],
  },
] satisfies CalculatorArticleSection[];
