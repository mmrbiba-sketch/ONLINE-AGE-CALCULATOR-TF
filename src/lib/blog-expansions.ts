import type { BlogSection } from "./blog-posts";

export type BlogExpansion = {
  answerBox: string;
  table: { caption: string; headers: string[]; rows: string[][] };
  sections: BlogSection[];
};

export const blogExpansions: Record<string, BlogExpansion> = {
  "how-to-calculate-your-age": {
    "answerBox": "To calculate your age, count complete years from your birth date to the target date, then complete months from your last birthday, then the remaining days. You turn a year older on your birthday itself, not the day after it.",
    "table": {
      "caption": "Age of someone born 15 March 1990 on four different dates",
      "headers": [
        "Date checked",
        "Age",
        "Why"
      ],
      "rows": [
        [
          "14 March 2020",
          "29 years, 11 months, 28 days",
          "One day before the 30th birthday"
        ],
        [
          "15 March 2020",
          "30 years exactly",
          "The birthday itself completes the year"
        ],
        [
          "10 January 2025",
          "34 years, 9 months, 26 days",
          "Last birthday was 15 March 2024"
        ],
        [
          "20 June 2025",
          "35 years, 3 months, 5 days",
          "Three months after 15 March 2025, plus 5 days"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: born 15 March 1990, checked on 10 January 2025",
        "paragraphs": [
          "Start with the birthdays. Someone born on 15 March 1990 turned 34 on 15 March 2024, and will not turn 35 until 15 March 2025, so on 10 January 2025 the complete years are 34, even though simply subtracting 1990 from 2025 gives 35. That subtraction is only the starting point; because January comes before March in the year, the birthday for 2025 has not happened yet, and one year must come off the rough answer before you go any further.",
          "Next, count complete months from the last birthday, 15 March 2024. Adding months one at a time reaches 15 December 2024 after nine months, while ten months would land on 15 January 2025, which is after the date being checked. So the months figure is 9. Finally, count the leftover days from 15 December 2024 to 10 January 2025: December has 31 days, so 16 days remain in December after the 15th, plus 10 days in January, giving 26 days. The full age is 34 years, 9 months and 26 days."
        ]
      },
      {
        "heading": "Step-by-step checklist you can follow by hand",
        "paragraphs": [
          "First, write down both dates in full, including the year, and decide which date you are calculating age on: today, a future event, or a date in the past. Second, subtract the birth year from the target year. Third, compare the month and day: if the target month and day fall before the birth month and day, subtract one from the years figure, because that year's birthday has not yet been reached. This single check is what turns a rough year difference into a correct completed age.",
          "Fourth, find the most recent birthday and count whole calendar months forward from it, stopping before you pass the target date. Fifth, count the remaining days from that monthly anniversary to the target date, remembering that months have different lengths and February changes in leap years. Finally, sanity-check the result: the years, months and days added back onto the birth date should land exactly on the target date. If they overshoot by even one day, one of the three figures is too large and needs reducing."
        ]
      },
      {
        "heading": "Common mistakes that quietly change the answer",
        "paragraphs": [
          "The most common mistake is subtracting years only and stopping there, which overstates age for everyone whose birthday is still ahead in the current year. A second mistake is treating every month as 30 days when counting the leftover days; that shortcut drifts badly around February and around the 31-day months, and it can turn a correct months figure into a wrong one. A third is counting both the birth date and the target date inclusively, which adds a day that has not actually elapsed: on the day you are born, your age is zero days, not one day.",
          "Month-end birthdays need care too. Online Age Calculator clamps to the end of a shorter month, so someone born on 31 January reaches one month on 28 February in a non-leap year rather than waiting for a 31 February that never exists. Leap-day births follow a similar convention here: a 29 February birthday is treated as 28 February in non-leap years, so the person turns a year older on 28 February. Other calculators may choose 1 March instead, which is why two tools can disagree by a day for leap-day births without either being careless."
        ]
      },
      {
        "heading": "Limitations: when official age rules differ",
        "paragraphs": [
          "A calendar age calculation tells you how much time has elapsed, but official decisions do not always use elapsed time in exactly this way. Eligibility rules for voting, driving, pensions, insurance or school entry are set by the relevant authority, and some define the qualifying moment by the start or end of the birthday, by a fixed cut-off date in the year, or by age at a specific reference date rather than age today. The same person can therefore be old enough under one rule and not yet under another, even though their birth date never changes.",
          "Time of birth can matter at the margins as well. This kind of calculator works in whole calendar dates, so it treats the birthday as reached on the birthday date itself, regardless of the hour of birth. If a legal deadline, an insurance policy or a competition rule turns on an exact moment, check that rule's own wording instead of relying on a general age result. For everyday purposes the date-based answer is the right one; for anything with consequences, the governing document wins over any calculator, including this one."
        ]
      }
    ]
  },
  "how-old-am-i-in-days": {
    "answerBox": "Your age in days is the number of whole days elapsed since your birth date, counting zero on the day you were born. It includes every leap day you have lived through, so it is not simply your age in years multiplied by 365.",
    "table": {
      "caption": "Days elapsed for someone born 1 January 2000",
      "headers": [
        "Date checked",
        "Age in days",
        "Note"
      ],
      "rows": [
        [
          "1 January 2000",
          "0 days",
          "The birth date itself counts as zero"
        ],
        [
          "1 January 2001",
          "366 days",
          "The year 2000 was a leap year"
        ],
        [
          "1 January 2010",
          "3,653 days",
          "Includes leap days in 2000, 2004 and 2008"
        ],
        [
          "1 January 2020",
          "7,305 days",
          "Five leap days included across 20 years"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: counting days from 1 January 2000",
        "paragraphs": [
          "Take someone born on 1 January 2000. On 1 January 2001 they are exactly one year old, but their age in days is 366, not 365, because 29 February 2000 fell inside that first year of life. Extending the same logic, by 1 January 2010 ten years have passed. Ten ordinary years would give 3,650 days, but three leap days, in 2000, 2004 and 2008, were lived through along the way, so the correct total is 3,653 days. Each leap day is a real day of life and belongs in the count.",
          "By 1 January 2020, twenty years have elapsed. Twenty times 365 is 7,300, and the leap days in 2000, 2004, 2008, 2012 and 2016 add five more, giving 7,305 days. Notice the pattern: the day count is always the year count times 365, plus one for every 29 February that falls strictly after the birth date and on or before the date being checked. A leap day before you were born, or after the target date, adds nothing, which is why two people of the same age in years can differ by a day in total days."
        ]
      },
      {
        "heading": "Step-by-step: how to work out your own day count",
        "paragraphs": [
          "First, fix the two dates: your birth date and the date you want your age on. Second, count the complete years between them and multiply by 365. Third, list every 29 February that falls after your birth date and up to and including the target date, and add one day for each. Fourth, if the target date is not an exact birthday, add the extra days since your last birthday, counting carefully through months of different lengths rather than assuming 30-day months.",
          "Finally, check the boundary cases. If the target date is your birth date, the answer must be zero, because no time has elapsed yet. If the target date is the day after your birth, the answer is one day. A quick cross-check is to reverse the process: adding your day count back onto your birth date should land exactly on the target date. If it lands one day late, you have almost certainly counted both endpoints, the classic inclusive-counting error, and should subtract one day from the total."
        ]
      },
      {
        "heading": "Common mistakes when converting age to days",
        "paragraphs": [
          "The biggest mistake is multiplying age in years by 365 and presenting that as the day count. Over a long life this quietly drops roughly one day every four years, so a 40-year-old would be understated by about ten days. The opposite mistake is multiplying by 365.25 and rounding, which gives a reasonable average but is wrong for any specific person, because whether a particular leap day falls inside your lifetime depends on your exact birth date, not on an average spread across centuries.",
          "Another frequent error is counting the birth date as day one. That is how some traditions count age, and it is how hospital stays or event durations are sometimes described, but elapsed age starts at zero: a newborn is zero days old, then one day old the following day. Mixing the two conventions produces answers that are consistently one too high. It is also easy to mishandle 29 February itself: someone born on that date has still lived through it as their first day boundary, and the next leap day four years later adds to their total like anyone else's."
        ]
      },
      {
        "heading": "Limitations: what a day count does and does not tell you",
        "paragraphs": [
          "An age in days is exact as a measure of elapsed calendar time, but it says nothing by itself about legal or official age. Rules that depend on age are almost always written in completed years, sometimes with a cut-off date, so a person who is 6,574 days old may or may not count as 18 for a particular purpose depending on whether their 18th birthday has actually been reached and how the rule is worded. Use the day count for milestones and curiosity; use the governing rule for decisions.",
          "The count is also date-based rather than hour-based. Someone born late in the evening and checked early in the morning of a later date has technically lived a few hours less than the whole-day figure suggests, and time zones can shift which calendar date it is. For celebrating 10,000 days of life or comparing siblings, that precision does not matter. For anything where an exact moment decides eligibility, the date-based day count is only an approximation of the true elapsed time, and the official wording should be followed instead."
        ]
      }
    ]
  },
  "how-old-am-i-in-weeks": {
    "answerBox": "Your age in weeks is your age in days divided by seven, with any leftover days shown as a remainder. Because a year is not a whole number of weeks, birthdays do not fall on the same weekday each year.",
    "table": {
      "caption": "Converting elapsed days into weeks and remaining days",
      "headers": [
        "Elapsed days",
        "Age in weeks",
        "Remainder"
      ],
      "rows": [
        [
          "7 days",
          "1 week",
          "0 days"
        ],
        [
          "30 days",
          "4 weeks",
          "2 days"
        ],
        [
          "365 days",
          "52 weeks",
          "1 day"
        ],
        [
          "366 days",
          "52 weeks",
          "2 days"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: born 10 May 1995, checked on 10 May 2025",
        "paragraphs": [
          "Someone born on 10 May 1995 turns 30 on 10 May 2025. First find the elapsed days: thirty years at 365 days each gives 10,950 days, and the leap days lived through in 1996, 2000, 2004, 2008, 2012, 2016, 2020 and 2024 add eight more, for a total of 10,958 days. That day count, including every leap day, is the foundation for the weeks figure; skipping the leap days at this stage would throw the final answer off by more than a week.",
          "Now divide 10,958 by seven. Seven goes into it 1,565 times, because 1,565 multiplied by seven is 10,955, leaving a remainder of three days. So this person is 1,565 weeks and 3 days old on their 30th birthday. The remainder also explains the weekday shift: born on a Wednesday, their 30th birthday falls three weekdays later, on a Saturday. Whenever the remainder is not zero, the birthday weekday moves by exactly that many days, which is why birthdays wander through the week over a lifetime."
        ]
      },
      {
        "heading": "Step-by-step checklist for age in weeks",
        "paragraphs": [
          "First, work out the exact number of days elapsed between the birth date and the target date, including leap days and counting zero on the birth date itself. Second, divide that total by seven using whole-number division: the quotient is the complete weeks. Third, multiply the quotient back by seven and subtract from the day total; what remains, always between zero and six, is the extra days. Fourth, present both parts together, because weeks alone discard up to six days of real age.",
          "A useful check is the weekday test. If the remainder is zero, the target date falls on the same weekday as the birth date. If the remainder is three, it falls three weekdays later. If your calculated remainder does not match the actual weekdays on a calendar, an error has crept into the day count, most often a missed or double-counted leap day. Checking the weekdays takes seconds and catches the most common arithmetic slips before they reach the final answer."
        ]
      },
      {
        "heading": "Common mistakes with weeks of age",
        "paragraphs": [
          "The most common mistake is multiplying age in years by 52 and calling that the weeks figure. A year is 52 weeks plus one day, or plus two in a leap year, so the shortcut falls further behind with every year of life; by age 30 it understates the true figure by roughly six weeks. A related error is dividing months by four, as if a month were exactly four weeks, when in fact only February in a non-leap year fits that pattern and every other month is longer.",
          "Confusion with pregnancy weeks causes another kind of mistake. Gestational age is conventionally counted from the first day of the last menstrual period, roughly two weeks before conception, so a baby described as born at 40 weeks has not been alive for 40 weeks. Age in weeks after birth starts at zero on the birth date and counts elapsed time only. Keeping those two conventions separate matters when comparing a newborn's age in weeks with the pregnancy timeline that preceded it."
        ]
      },
      {
        "heading": "Limitations: where weeks help and where they mislead",
        "paragraphs": [
          "Weeks are genuinely useful in early life, when development is tracked week by week and a difference of a few weeks is significant, and for milestones such as 1,000 weeks of life. They are also handy for comparing two children born close together. Beyond infancy, though, weeks become an awkward unit: the numbers grow large, the remainder days are easy to drop, and almost no official rule is written in weeks of age, so the figure rarely decides anything practical for an adult.",
          "Official contexts that do use weeks, such as parental leave, benefit waiting periods or school terms, define their own start points and counting rules, which may not match elapsed age at all. A rule expressed in weeks from a birth, for example, may count the week of birth as week one rather than starting from zero elapsed weeks. As with days and months, the calculator gives you honest elapsed time; if a decision depends on a rule, that rule's own definition is the one that counts, even when it differs from the calendar arithmetic."
        ]
      }
    ]
  },
  "how-old-am-i-in-months": {
    "answerBox": "Your age in months counts complete calendar months since your birth date, plus any remaining days. Calendar months vary in length, so this is not the same as dividing your age in days by thirty or by an average month length.",
    "table": {
      "caption": "Complete calendar months for four birth and check dates",
      "headers": [
        "Born",
        "Date checked",
        "Age in months"
      ],
      "rows": [
        [
          "31 January 2023",
          "28 February 2023",
          "1 month exactly (clamped to month end)"
        ],
        [
          "15 June 2020",
          "15 June 2021",
          "12 months exactly"
        ],
        [
          "15 June 2020",
          "20 September 2022",
          "27 months, 5 days"
        ],
        [
          "29 February 2020",
          "28 February 2021",
          "12 months exactly (leap-day convention)"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: born 15 June 2020, checked on 20 September 2022",
        "paragraphs": [
          "A child born on 15 June 2020 reaches twelve complete months on 15 June 2021, their first birthday, and twenty-four months on 15 June 2022. From there, count forward month by month: 15 July 2022 is 25 months, 15 August is 26 months, and 15 September 2022 is 27 complete months. The check date, 20 September 2022, is five days after that monthly anniversary, so the age is 27 months and 5 days. Each step lands on the 15th because that date exists in every month.",
          "Notice what this method avoids: it never asks how many days are in a month. June, July and August have different lengths, but the monthly anniversary is defined by the calendar date, not by a fixed number of days. That is why 27 months here spans more days than 27 months for a child born in a different part of the year. Calendar months are the unit parents, doctors and nurseries actually use, and the anniversary method matches how they count, even though the underlying day totals differ from child to child."
        ]
      },
      {
        "heading": "Step-by-step: counting complete months correctly",
        "paragraphs": [
          "First, note the birth date and the target date. Second, count complete years and multiply by twelve to get a starting months figure. Third, from the most recent birthday, count whole calendar months forward, moving to the same date in each following month, and stop before passing the target date. Fourth, count the leftover days from the last monthly anniversary to the target date. The result is complete months plus remaining days, which together rebuild the target date exactly when added back to the birth date.",
          "Month-end births need the clamping rule. Online Age Calculator clamps to the end of a shorter month, so a baby born on 31 January completes one month on 28 February in a non-leap year, and a baby born on 29 February 2020 completes twelve months on 28 February 2021. Without clamping, those children would have no monthly anniversary at all in February. When you check your own result, apply the same rule: if the anniversary date does not exist in a month, use that month's last day instead."
        ]
      },
      {
        "heading": "Common mistakes when expressing age in months",
        "paragraphs": [
          "The most common mistake is dividing age in days by 30, or by 30.44 as an average month, and rounding. That produces a number that looks plausible but often disagrees with the calendar count by a month, especially for babies, where a month either way matters. A related error is multiplying age in years by twelve and adding the current month number, which double counts whenever this year's birthday has not yet happened and ignores the day of the month entirely.",
          "Another mistake is assuming a child described as 18 months old is exactly halfway between one and two in days. Eighteen calendar months from a January birth covers a different number of days than eighteen months from a July birth, because the months involved have different lengths and may or may not include a leap day. Clothing sizes, developmental charts and nursery groupings that use months all accept this variation; they are calendar labels, not precise day counts, and treating them as exact durations leads to false comparisons between children."
        ]
      },
      {
        "heading": "Limitations: official rules that use months of age",
        "paragraphs": [
          "Months of age appear in official contexts such as child benefits, nursery admissions, vaccination schedules and some insurance or travel rules for infants, for example whether a baby travels as an infant under two years. Those rules are written by the organisation applying them, and they may define the boundary by the date the child reaches a given month, by age on a fixed cut-off date, or by completed years instead. A calculator result in months is a starting point, not a guarantee of how a particular rule will be applied.",
          "There is also a natural limit to usefulness: months are precise and meaningful for babies and toddlers, reasonable for young children, and increasingly unwieldy for adults, where hundreds of months convey less than years and months combined. If you need an adult age in months for a form, give complete calendar months as calculated here and keep the remaining days separate rather than rounding up. Rounding a part-month up to a whole month overstates age and can matter where a threshold is involved."
        ]
      }
    ]
  },
  "lunar-age-explained": {
    "answerBox": "Lunar age expresses your elapsed lifetime in average lunar months of about 29.53 days, or lunar years of twelve such months. Because a lunar year is shorter than a solar year, your lunar age in years is higher than your usual age.",
    "table": {
      "caption": "Elapsed solar time converted using the average lunar month of 29.53059 days",
      "headers": [
        "Elapsed time",
        "Lunar months",
        "Lunar years"
      ],
      "rows": [
        [
          "354 days",
          "About 11.99",
          "About 1.00"
        ],
        [
          "365 days",
          "About 12.36",
          "About 1.03"
        ],
        [
          "3,653 days (10 years incl. 3 leap days)",
          "About 123.70",
          "About 10.31"
        ],
        [
          "10,957 days (1 Jan 1990 to 1 Jan 2020)",
          "About 371.04",
          "About 30.92"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: thirty solar years in lunar terms",
        "paragraphs": [
          "Take someone born on 1 January 1990 and checked on 1 January 2020. Their solar age is exactly 30 years, and the elapsed time is 10,957 days: thirty times 365, plus leap days in 1992, 1996, 2000, 2004, 2008, 2012 and 2016. To express that lifetime in lunar terms, divide the day count by the average lunar month, about 29.53059 days, the average time from one new moon to the next. The result is about 371.04 lunar months lived.",
          "Grouping those lunar months into lunar years of twelve gives about 30.92 lunar years. So on their 30th solar birthday, this person is already nearly 31 in lunar years, roughly eleven lunar months ahead of their familiar age. The gap grows steadily because each lunar year of about 354.37 days finishes roughly eleven days before the solar year does. Over a long life the difference accumulates to more than a full extra year: by around age 33 in solar terms, a person has lived about 34 lunar years."
        ]
      },
      {
        "heading": "Step-by-step: how the lunar calculation works",
        "paragraphs": [
          "First, find the exact number of days elapsed since the birth date, including leap days and counting zero on the birth date itself. Second, divide that total by 29.53059, the average length of a lunar month, to get lunar months. Third, if you want lunar years, divide the lunar months by twelve, or equivalently divide the day count by about 354.37, the length of twelve average lunar months. Keep a decimal part rather than rounding to whole months, because the fraction shows how far through the current lunar month you are.",
          "It is important to understand what this calculation is: an average-based estimate of how many moon cycles fit into your lifetime. It is not a conversion into any actual lunar calendar. Real lunar calendars, such as the Islamic Hijri calendar or the Chinese calendar, are built from observed or calculated new moons, month by month, and the Chinese calendar also inserts leap months to stay aligned with the seasons. Converting a birth date into those calendars is a different task with different answers, and this average method should not be presented as one."
        ]
      },
      {
        "heading": "Common mistakes about lunar age",
        "paragraphs": [
          "One common mistake is assuming a lunar month is exactly 28 days, a figure that comes from rounding the moon's cycle or confusing it with four weeks. Using 28 days inflates the lunar month count noticeably over a lifetime. Another is treating lunar age as the traditional East Asian age reckoning, where a baby is counted as one at birth and gains a year at Lunar New Year. That system is about calendar years and social convention, not about dividing elapsed days by the length of a moon cycle, and the two give different numbers.",
          "A third mistake is expecting a lunar birthday to fall on the same solar date each year. Because the lunar year is about eleven days shorter, the anniversary drifts earlier through the solar calendar, cycling through the seasons over roughly three decades. That drift is exactly why festivals tied to lunar calendars move around the solar year. It also means there is no single solar date you can circle permanently as your lunar birthday; each year's date has to be worked out from the day count or from the relevant calendar."
        ]
      },
      {
        "heading": "Limitations: estimate, not an official age",
        "paragraphs": [
          "Lunar age here is an average estimate. Actual lunations vary slightly in length because the moon's orbit is not a perfect circle, so the true number of new moons since a given birth date can differ from the average-based figure by a small amount, and the exact phase of the moon on your birth date is not captured by dividing total days by an average. If you need the precise count of moon cycles or your birth date in a specific lunar calendar, that requires astronomical data or a proper calendar conversion, not this approximation.",
          "No official system uses this lunar age for legal purposes. Identity documents, eligibility rules and contracts use solar calendar dates, and where religious observance follows a lunar calendar, the relevant calendar's own dates govern, not an averaged calculation. Lunar age is best treated as an interesting alternative lens on elapsed time: a way of counting your life in moon cycles. Presented that way, with the averaging made clear, it is honest and informative; presented as a calendar conversion or an official age, it would mislead."
        ]
      }
    ]
  },
  "age-difference-between-two-people": {
    "answerBox": "The age difference between two people is the time between their birth dates, found by subtracting the earlier date from the later one. It stays fixed in days for life, even though the gap looks smaller as both people grow older.",
    "table": {
      "caption": "Age differences for four pairs of birth dates",
      "headers": [
        "Person A born",
        "Person B born",
        "Age difference"
      ],
      "rows": [
        [
          "15 March 1990",
          "20 June 1995",
          "5 years, 3 months, 5 days (1,923 days)"
        ],
        [
          "20 June 1995",
          "15 March 1990",
          "5 years, 3 months, 5 days (order does not matter)"
        ],
        [
          "29 February 2000",
          "28 February 2001",
          "1 year exactly (365 days, leap-day convention)"
        ],
        [
          "31 January 2023",
          "28 February 2023",
          "1 month exactly (28 days, clamped to month end)"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: born 15 March 1990 and 20 June 1995",
        "paragraphs": [
          "To find the gap between someone born on 15 March 1990 and someone born on 20 June 1995, start from the earlier birth date and build forward to the later one. Adding five complete years to 15 March 1990 reaches 15 March 1995. Adding three complete months reaches 15 June 1995. Adding five more days reaches 20 June 1995 exactly. The age difference is therefore 5 years, 3 months and 5 days, and the older person is the one born in 1990.",
          "As a cross-check in days, the gap is 1,923 days. Five years from March 1990 to March 1995 contain one leap day, 29 February 1992, so that stretch is 1,826 days; the period from 15 March to 20 June 1995 adds 97 days, giving 1,923 in total. That day count never changes: on any future date, the older person will still have lived exactly 1,923 more days than the younger. Expressing the gap both ways, in years-months-days and in total days, makes it easy to verify and easy to compare with other pairs."
        ]
      },
      {
        "heading": "Step-by-step checklist for comparing two birth dates",
        "paragraphs": [
          "First, identify which birth date is earlier; that person is older, and the calculation always runs from the earlier date to the later one, whichever order the dates were entered in. Second, count complete years forward from the earlier date without passing the later date. Third, count complete calendar months from that point, again stopping before overshooting. Fourth, count the remaining days. The three figures together are the age difference, and adding them back onto the earlier birth date should land exactly on the later birth date.",
          "Apply the same month-end conventions as ordinary age calculation. Online Age Calculator clamps to the end of a shorter month, so 31 January to 28 February is one complete month, and a 29 February birthday is treated as 28 February in non-leap years, making 29 February 2000 to 28 February 2001 exactly one year. If both people share the same birth date, as with twins born on the same day, the difference is zero, regardless of the times of day they were born, because this calculation works in whole calendar dates."
        ]
      },
      {
        "heading": "Common mistakes when working out an age gap",
        "paragraphs": [
          "The most common mistake is subtracting the birth years and reporting that as the difference. Two people born in 1990 and 1995 are not necessarily five years apart: depending on the months, the true gap could be anything from just over four years to nearly six. A subtler mistake is calculating each person's current age in years, months and days and then subtracting those figures directly. Because months have different lengths, that subtraction can produce a months-and-days remainder that differs slightly from the direct birth-date-to-birth-date calculation, even though the total days agree.",
          "Another mistake is assuming the gap shrinks or grows over time. In days it never changes, and in years-months-days anchored to the earlier birth date it is fixed too. What changes is proportion: a five-year gap is enormous between a newborn and a five-year-old, noticeable between teenagers, and minor between people in their sixties. Describing the gap as a percentage of the younger person's age can be illuminating, but it should be labelled as a proportion, not confused with the difference itself, which remains constant throughout both lives."
        ]
      },
      {
        "heading": "Limitations: when the simple difference is not the whole story",
        "paragraphs": [
          "A birth-date difference measures elapsed time between two births, nothing more. It does not capture developmental stage, school-year grouping or legal status, all of which may treat two people as the same age or different ages depending on cut-off dates. Children born a few weeks apart can fall into different school years, while children nearly a year apart can share a class, because admissions rules use fixed dates rather than exact gaps. The same applies to sports age categories, insurance bands and benefit rules, each with its own reference date.",
          "Time of birth is also invisible to a date-based calculation. Twins born either side of midnight have birth dates a day apart and show a one-day difference, while siblings born almost a full day apart on the same calendar date show zero. For family curiosity and general comparison that precision is fine. Where an exact gap matters, for medical records or legal questions, the recorded birth times and the governing rule matter more than a calendar difference, and those sources should be used instead of a general calculator result."
        ]
      }
    ]
  },
  "leap-year-birthday-age-calculation": {
    "answerBox": "If you were born on 29 February, Online Age Calculator treats 28 February as your birthday in a non-leap year, so your completed age increases on 28 February. In a leap year it increases on 29 February itself. Other organisations may use 1 March, so check their rule.",
    "table": {
      "caption": "Worked example: born 29 February 2000",
      "headers": [
        "Date checked",
        "Completed age",
        "Why"
      ],
      "rows": [
        [
          "27 February 2023",
          "22 years",
          "The 2023 birthday date has not yet been reached."
        ],
        [
          "28 February 2023",
          "23 years",
          "Online Age Calculator uses 28 February in a non-leap year."
        ],
        [
          "28 February 2024",
          "23 years",
          "2024 is a leap year, so the birthday is 29 February."
        ],
        [
          "29 February 2024",
          "24 years",
          "The actual leap-day birthday has been reached."
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: a leap-day birthday over four years",
        "paragraphs": [
          "Suppose someone was born on 29 February 2000. On 27 February 2023 they are still 22, because their 2023 birthday point has not arrived. Under the Online Age Calculator convention, 28 February 2023 stands in for the missing 29 February, so on that day they turn 23. That is a calculation convention, not a claim that every school, employer, insurer or government office uses the same date.",
          "The next year is different because 2024 is a leap year and 29 February exists. On 28 February 2024 this person is still 23, and on 29 February 2024 they turn 24. Counting the days gives the same picture: from 29 February 2000 to 29 February 2024 is 8,766 days, which is 24 lots of 365 days plus the six leap days in 2004, 2008, 2012, 2016, 2020 and 2024. Writing those four dates in a row is the quickest way to see the pattern: the age holds steady across the end of February 2024, then changes on the leap day itself."
        ]
      },
      {
        "heading": "Why 28 February and 1 March both appear",
        "paragraphs": [
          "There are two sensible ways to handle a missing date. One is to move the birthday back to 28 February, the last day of the birth month. The other is to move it forward to 1 March, the first day after February ends. Both preserve one birthday point in every year, but they give different answers for a single day: on 28 February in a non-leap year, the first method says the person has turned a year older and the second says they have not.",
          "Online Age Calculator uses 28 February, and stating that openly matters more than pretending there is one universal answer. If an age result affects a form, a deadline, eligibility or a legal document, do not rely on a general calculator alone. Ask the organisation concerned which date it recognises, because its rule, not the calculator's convention, will decide how your age is treated for that purpose. For a birthday celebration either date can be chosen freely, but for an age calculation the chosen convention should be named, so anyone checking the result knows exactly why it changed that day."
        ]
      },
      {
        "heading": "Common mistakes with leap-year ages",
        "paragraphs": [
          "The most common mistake is simply subtracting the birth year from the current year. For someone born on 29 February 2000, 2023 minus 2000 gives 23, but that answer is wrong on every date in 2023 before the birthday point. Year subtraction only gives the age the person will reach during that calendar year; it does not tell you whether they have reached it yet on the date you are checking.",
          "Another mistake is counting leap years carelessly when working out age in days. A period that includes 29 February has one extra day, but a period that starts after February in a leap year may not include that year's leap day at all. Always count the actual 29 February dates that fall inside the period. Also remember that a year ending in 00 is only a leap year if it is divisible by 400, so 2000 was a leap year but 1900 was not. The same care applies to anniversaries and other 29 February dates: decide the stand-in date first, then count, rather than counting first and arguing about the missing day afterwards."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Before trusting a leap-day age result, check four things. First, confirm the birth date really is 29 February and the birth year really was a leap year. Second, note whether the date you are checking falls in a leap year or a non-leap year. Third, check whether that date is before, on or after 28 February or 29 February as appropriate. Fourth, if the result will be used officially, confirm which convention the organisation applies.",
          "This calculation gives completed years from calendar dates; it does not settle legal age where a specific law or policy defines it differently, and it does not account for the time of day someone was born. Someone born late on 29 February and checked early on their birthday date may not yet have lived the full number of hours, even though date-based age counts them as having reached the birthday. For everyday use the date convention is clear and consistent, but official decisions need the official rule. If two calculators disagree about a leap-day age, compare their stated conventions before assuming one has made an arithmetic error; a one-day difference at the end of February usually explains it."
        ]
      }
    ]
  },
  "chronological-age-explained": {
    "answerBox": "Chronological age is how long you have lived since your birth date, measured to a chosen date. It is usually stated in completed years, then remaining months and days. It says nothing by itself about health, development, maturity or how old someone feels.",
    "table": {
      "caption": "Worked example: born 15 June 2010",
      "headers": [
        "Date checked",
        "Chronological age",
        "How it is counted"
      ],
      "rows": [
        [
          "15 June 2025",
          "15 years exactly",
          "Fifteen full years since the birth date."
        ],
        [
          "14 June 2026",
          "15 years, 11 months, 30 days",
          "One day short of the sixteenth birthday."
        ],
        [
          "15 June 2026",
          "16 years exactly",
          "The sixteenth birthday has been reached."
        ],
        [
          "20 June 2026",
          "16 years, 0 months, 5 days",
          "Five days past the sixteenth birthday."
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: counting years, months and days",
        "paragraphs": [
          "Take someone born on 15 June 2010 and check their age on 14 June 2026. They reached 15 years on 15 June 2025. From there, eleven full months take them to 15 May 2026, and a further 30 days take them to 14 June 2026. Their chronological age is therefore 15 years, 11 months and 30 days. The next day, 15 June 2026, they turn exactly 16.",
          "Notice how the count is built in stages rather than by dividing total days by 365. Months have different lengths, and some years contain a leap day, so a simple division gives only an approximation. Counting completed years first, then completed months from the last birthday, then the remaining days keeps the result tied to real calendar dates and makes it easy to check by hand. Checking the day before, the day of and the day after a birthday is a useful habit, because those three dates show exactly where the completed-years figure changes and where it does not."
        ]
      },
      {
        "heading": "Chronological age is not the same as other kinds of age",
        "paragraphs": [
          "Chronological age only measures elapsed time. It does not measure physical development, fitness, health, experience or maturity, and two people with the same chronological age can differ a great deal in all of those. When articles talk about biological age, mental age or developmental age, they are using different ideas with different methods, and their results should not be mixed up with a date calculation.",
          "This distinction matters when age is used for decisions. A school, employer or service may set a rule based on chronological age because it is simple and verifiable from a birth date. That does not mean everyone who passes the cutoff is identical in readiness or ability; it only means the rule uses time lived as its measure. Understanding what the number does and does not claim helps you use it fairly. Keeping the terms separate also prevents unfair comparisons: a rule based on chronological age is a rule about dates, and it should be described that way rather than as a judgement about the person."
        ]
      },
      {
        "heading": "Common mistakes when working out chronological age",
        "paragraphs": [
          "The biggest mistake is subtracting years without checking whether the birthday has happened yet. Someone born on 15 June 2010 is not 16 throughout 2026; they are 15 until 15 June and 16 from that date. A second mistake is treating every month as 30 days or every year as 365 days when an exact answer is needed. Those shortcuts drift, especially across February and leap years.",
          "Month-end birth dates need extra care. If someone was born on 31 January, there is no 31 February, so counting completed months requires a convention for where the one-month point falls. Different calculators can handle this slightly differently. If your result sits close to an important cutoff, check the exact dates rather than trusting a rounded figure, and confirm the rule used by whoever set the cutoff. Rounding is another quiet source of error: describing someone as nearly sixteen may be fine in conversation, but it is not a substitute for the exact age when a cutoff date is involved."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "To check a chronological age by hand, write down the birth date and the date you are checking to. Count the completed years up to the most recent birthday. Then count completed months from that birthday, and finally the leftover days. Sense-check the result: the months part should be between 0 and 11, and adding the years, months and days back onto the birth date should land exactly on the date you checked.",
          "A date-based calculation ignores the time of day, so on the birthday itself it counts the person as having reached the new age even if they were born later in the day. It also depends on the birth date being correct; a wrong day or month in the input produces a confidently wrong answer. Chronological age is exact about elapsed calendar time, but it cannot tell you anything about health, development or capability on its own. If a result looks surprising, re-enter the dates and check the day and month have not been swapped, since date formats differ between countries and that swap is a very common input error."
        ]
      }
    ]
  },
  "baby-age-in-weeks-and-months": {
    "answerBox": "A baby's age in weeks is the number of completed seven-day periods since birth, while age in months counts completed calendar months. The two do not convert neatly, because months have 28 to 31 days. Always state which one you mean when sharing a baby's age.",
    "table": {
      "caption": "Worked example: baby born 1 January 2026",
      "headers": [
        "Date checked",
        "Age in weeks and days",
        "Age in months"
      ],
      "rows": [
        [
          "15 January 2026",
          "2 weeks exactly (14 days)",
          "0 completed months"
        ],
        [
          "12 February 2026",
          "6 weeks exactly (42 days)",
          "1 month, 11 days"
        ],
        [
          "1 April 2026",
          "12 weeks, 6 days (90 days)",
          "3 months exactly"
        ],
        [
          "1 July 2026",
          "25 weeks, 6 days (181 days)",
          "6 months exactly"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: weeks and months side by side",
        "paragraphs": [
          "Suppose a baby is born on 1 January 2026. On 15 January the baby is 14 days old, which is exactly 2 weeks, but has not yet completed one calendar month. On 12 February the baby is 42 days old, exactly 6 weeks, and also 1 month and 11 days old. Both descriptions are correct; they simply measure the same period in different units.",
          "By 1 April 2026 the baby is exactly 3 calendar months old. Counting the days gives 90: 31 in January, 28 in February 2026 and 31 in March. Ninety days is 12 weeks and 6 days, not a tidy number of weeks. By 1 July the baby is 6 months old and 181 days old, which is 25 weeks and 6 days. Months and weeks rarely line up exactly. Laying the dates out like this also shows why a baby can be described as six weeks old and just over one month old at the same time without either description being wrong."
        ]
      },
      {
        "heading": "Why parents hear both weeks and months",
        "paragraphs": [
          "In the first weeks of life, small differences matter for everyday routines, so age is often described in days and then weeks. A two-week-old and a six-week-old are at noticeably different stages, and weeks capture that change better than rounding both to under two months. As babies grow, months become the more convenient unit, and most people switch to months and then years.",
          "Confusion arises when the two systems are converted as if they were interchangeable. Four weeks is 28 days, but a calendar month is usually longer than that, so four weeks is not quite one month, and twelve weeks is not quite three months. If a form, appointment letter or product label asks for age in a particular unit, give that unit rather than converting loosely, and include the birth date if there is any doubt. When relatives ask how old the baby is, giving the unit you are using avoids the familiar confusion where one person hears weeks, another assumes months, and the baby seems to age overnight."
        ]
      },
      {
        "heading": "Common mistakes with baby age",
        "paragraphs": [
          "One common mistake is counting the birth day as day one instead of day zero. A baby born on 1 January is one day old on 2 January, not on the day of birth, and is one week old on 8 January. Counting inclusively shifts every result by a day and can make a baby seem a week older than they are a few days early.",
          "Another mistake is assuming every month has four weeks or 30 days when checking dates that matter, such as appointments or eligibility windows. February is shorter than other months, and a baby born at the end of a month may not have the same date in the following month. For anything time-sensitive, count actual calendar dates from the birth date, or ask the service involved how it counts. Growth charts and appointment schedules may each use their own age units, so reading the label on the chart or letter matters as much as knowing the baby's birth date itself."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "To work out a baby's age reliably, start from the exact birth date. Count total days to the date you are checking, divide by seven for completed weeks with leftover days, and separately count completed calendar months from the birth date. Then state both clearly, for example six weeks old or one month and eleven days old, rather than blending them into a single vague figure.",
          "This page only converts between calendar units; it does not assess growth, development or health, and it cannot say whether a baby's progress is typical. Babies develop at different rates, and questions about feeding, growth or milestones belong with a qualified health professional who knows the child. If a corrected age is used for a baby born early, that adjustment should come from the professionals involved, not from a general calculator. If you are tracking milestones for your own notes, recording the date alongside the age in weeks and months keeps the record clear when you look back on it months later."
        ]
      }
    ]
  },
  "when-do-children-start-school": {
    "answerBox": "Children usually start school in the school year when they reach a set age by a cutoff date, but the age and cutoff vary by country, region and school system. Check your local authority or school for the exact rule that applies to your child.",
    "table": {
      "caption": "Hypothetical example only: cutoff of 1 September, starting age 5",
      "headers": [
        "Child's birth date",
        "Age on 1 September 2024",
        "Result under this hypothetical rule"
      ],
      "rows": [
        [
          "31 August 2019",
          "5 years and 1 day",
          "Meets the cutoff, starts in 2024."
        ],
        [
          "1 September 2019",
          "Exactly 5 years",
          "Meets the cutoff if turning 5 on the day counts."
        ],
        [
          "2 September 2019",
          "4 years, 11 months, 30 days",
          "Misses the cutoff by one day, starts in 2025."
        ],
        [
          "15 June 2019",
          "5 years, 2 months, 17 days",
          "Meets the cutoff comfortably, starts in 2024."
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: how a cutoff date decides the year",
        "paragraphs": [
          "School starting rules are easier to understand with a hypothetical example. Imagine a system where children start school in the year they turn five on or before 1 September. A child born on 31 August 2019 turns five on 31 August 2024, just before the cutoff, so they start in 2024. A child born only two days later, on 2 September 2019, is still four on 1 September 2024 and starts in 2025 instead.",
          "That two-day difference in birth date produces a full year's difference in starting date, which surprises many parents. The child born on 2 September 2019 will be almost six when they start, while the child born on 31 August 2019 starts just after turning five. This is a feature of any cutoff system: a line has to be drawn somewhere, and children born either side of it are treated differently. Parents of children born just after a cutoff often feel the wait is unfair, but the same rule also means their child starts among the oldest in the class rather than the youngest."
        ]
      },
      {
        "heading": "Why the answer depends on where you live",
        "paragraphs": [
          "There is no single worldwide school starting age. Different countries set different ages, different regions within a country may run their own systems, and private or international schools may follow rules from elsewhere. Even the shape of the school year differs: some systems start in late summer or autumn, others at the start of the calendar year, which changes which birth dates fall into which intake.",
          "Because of this variety, a general age calculator can tell you how old your child will be on a given date, but it cannot tell you which class they will join. For that you need the rule from your local education authority, council, school district or the school itself. When you ask, confirm three things: the starting age, the cutoff date, and whether a birthday falling exactly on the cutoff counts as meeting it. Families who move home should check the rule again in the new area instead of assuming it matches the old one, because a different cutoff can shift the starting year by a full year."
        ]
      },
      {
        "heading": "Common mistakes and edge cases",
        "paragraphs": [
          "A frequent mistake is assuming a child starts school in the year they reach the starting age, without checking the cutoff. Under a 1 September cutoff, a child who turns five in October starts the following year, not the year of their fifth birthday. Another mistake is using the wrong year's cutoff when planning ahead; always match the cutoff date to the school year you are asking about.",
          "Edge cases deserve a direct check rather than a guess. These include children born exactly on the cutoff date, children who may start early or defer entry where the system allows it, and children moving between systems with different rules. Some systems allow flexibility based on readiness or individual circumstances, others do not. Only the responsible authority can confirm how those cases are handled where you live. Application deadlines are a separate trap: a child may be the right age to start, yet still miss a place if the application window for that intake has already closed."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "To plan ahead, first find your local starting age and cutoff date from an official source. Then calculate your child's exact age on that cutoff date in the relevant year. If they reach the required age on or before the cutoff, they would normally start that year; if their birthday falls after it, they would normally start the next year. Keep the official confirmation, not just your own calculation, for enrolment paperwork.",
          "This explanation uses a hypothetical cutoff to show how such rules work; it does not describe the law of any particular place, and rules can change over time. It also says nothing about whether a particular child is ready for school, which depends on far more than age. If you are unsure about timing, readiness or deferral options, discuss it with the school or local authority rather than relying on a general guide. Writing the cutoff date, the required age and your child's age on that date in one place makes it easy to explain the position to family members who expect a different starting year."
        ]
      }
    ]
  },
  "korean-age-system-explained": {
    "answerBox": "In the traditional Korean age system, a baby is one at birth and everyone gains a year on 1 January, so traditional age equals the current year minus the birth year plus one. Since the 2023 reform, official and legal contexts in South Korea generally use international age.",
    "table": {
      "caption": "Worked example: born 20 December 2000",
      "headers": [
        "Date",
        "Traditional Korean age",
        "International age"
      ],
      "rows": [
        [
          "20 December 2000",
          "1",
          "0 (newborn)"
        ],
        [
          "1 January 2001",
          "2",
          "0 years, 12 days"
        ],
        [
          "19 December 2026",
          "27",
          "25 years, 11 months, 29 days"
        ],
        [
          "20 December 2026",
          "27",
          "26 years exactly"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: one birth date, two ages",
        "paragraphs": [
          "Consider someone born on 20 December 2000. In the traditional Korean system they are one year old at birth. On 1 January 2001, when they are only twelve days old by international counting, they gain another year and become two in traditional age. The traditional count depends on the calendar year, not on how many birthdays have passed, which is why a December baby can be described as two while still a newborn.",
          "Fast forward to 2026. Traditional age is the current year minus the birth year plus one: 2026 minus 2000 plus one equals 27, and that figure applies for the whole of 2026. International age behaves differently: this person is 25 until 20 December 2026 and turns 26 on that birthday. So during most of 2026 the two systems differ by two years, and after the birthday they differ by one. That December example is the extreme case, but the same effect appears for any birthday late in the year: the traditional figure runs ahead of the international one for most of the year."
        ]
      },
      {
        "heading": "What changed in 2023",
        "paragraphs": [
          "For a long time, more than one way of counting age was used in South Korea, which could cause confusion in documents and everyday conversation. Reforms in 2023 moved official and legal usage towards international age, the system based on completed years since birth that is used in most other countries. Age in official contexts is therefore generally worked out from the birth date in the usual way.",
          "The traditional system has not vanished from everyday life. People may still use it socially, especially when talking about age groups or seniority, and older documents or habits may reflect it. The careful approach is to ask which system a number belongs to before comparing it with an international age, and to give your birth date when an exact age matters, since a birth date means the same thing in every system. When reading older Korean documents or watching older programmes, remembering this shift explains why ages mentioned may sound one or two years higher than the same person's age elsewhere."
        ]
      },
      {
        "heading": "Common mistakes when converting Korean age",
        "paragraphs": [
          "The most common mistake is assuming traditional age is always international age plus one. It can be plus one or plus two depending on whether the person's birthday has occurred yet this year. Before the birthday, traditional age is two more than international age; on and after the birthday, it is one more. Subtracting one without checking the birthday gives the wrong answer for part of every year.",
          "Another mistake is treating a traditional age from an old document, a profile or a conversation as if it were an international age. If someone said they were 27 in 2026 using the traditional system, they were born in 2000 and their international age during that year was 25 or 26. Working backwards through the formula, birth year equals current year minus traditional age plus one, avoids that confusion. Age-group labels based on birth year can also persist socially even when official age is counted internationally, which is another reason to ask what a stated age is based on."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "To convert correctly, first establish which system the age you have is expressed in. If it is traditional, recover the birth year with the formula above, then work out international age from the full birth date and whether this year's birthday has passed. If you are giving your own age, stating your birth date alongside it removes all ambiguity, whatever system the other person uses.",
          "This explanation covers the traditional formula and the general direction of the 2023 reform; it is not legal advice, and particular laws, contracts or services may define age in their own terms or have transitional arrangements. For anything official, check the current requirement with the organisation concerned and provide your documented birth date rather than a converted age figure. If a conversion matters for travel, study or work paperwork, use the birth date from an official document and let the receiving organisation apply its own age rule to it."
        ]
      }
    ]
  },
  "how-to-calculate-dog-age": {
    "answerBox": "A dog's calendar age is counted in completed years since birth, just like a person's. Converting that into human-equivalent years is only an estimate: the popular seven-year rule is a rough shortcut, and size and breed affect how dogs age, so treat any converted figure cautiously.",
    "table": {
      "caption": "The seven-year rule shown as arithmetic only, not as an accurate equivalent",
      "headers": [
        "Dog's calendar age",
        "Seven-year rule result",
        "How to read it"
      ],
      "rows": [
        [
          "1 year",
          "7",
          "A rough shortcut figure, not a measured equivalent."
        ],
        [
          "2 years",
          "14",
          "Dogs mature faster than this suggests early on."
        ],
        [
          "5 years",
          "35",
          "Mid-life timing varies with size and breed."
        ],
        [
          "10 years",
          "70",
          "Older dogs of different sizes age at different rates."
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: calendar age first, conversion second",
        "paragraphs": [
          "Start with the part that can be calculated exactly. If a dog was born on 10 March 2022, then on 10 March 2026 the dog is exactly four calendar years old, and on 9 March 2026 the dog is still three, turning four the next day. That counting works exactly as it does for people, and it is the figure to use for records, birthdays and anything that asks for the dog's actual age.",
          "Only after that does conversion come in, and conversion is where certainty ends. Multiplying four years by seven gives 28, but that number is the output of a rough rule of thumb, not a measurement. Two four-year-old dogs of different sizes or breeds are not necessarily at the same stage of life, even though the multiplication gives them the same figure. The arithmetic is exact; the meaning attached to it is not. Keeping the two figures labelled separately, four years old and roughly twenty-eight by the old rule, lets you enjoy the comparison without letting it distort the dog's actual record."
        ]
      },
      {
        "heading": "Why the seven-year rule is only a rough myth",
        "paragraphs": [
          "The idea that one dog year equals seven human years survives because it is simple and memorable, not because it is accurate. Dogs develop quickly in their first year or two, reaching maturity far sooner than a seven-times conversion would suggest, and their ageing afterwards does not proceed at one fixed rate for every dog. A single multiplier cannot capture a pattern that changes over a dog's life.",
          "Size is one of the clearest reasons the rule breaks down. Smaller and larger dogs generally have different lifespans and age at different rates, so the same calendar age can mean different things for different dogs. Breed and individual health also play a part. Any chart that converts dog years to human years is offering a simplified estimate for interest, not a precise equivalent for your particular dog. That is also why two dogs described as the same human-equivalent age may be at quite different stages: the conversion hides the size and breed differences that the calendar age alone cannot show."
        ]
      },
      {
        "heading": "Common mistakes when working out a dog's age",
        "paragraphs": [
          "One mistake is reporting the converted figure as if it were the dog's real age, for example telling a vet, insurer or boarding kennel that a dog is 28 when the dog is actually four. Always give the calendar age, or the birth date if known, and mention any human-equivalent figure only as a rough comparison. Mixing the two up can cause real confusion in records.",
          "Another mistake is assuming an unknown birth date can be recovered precisely from appearance or behaviour. With rescue dogs, age is often an estimate to begin with, and multiplying an estimate by seven produces a number that looks exact but rests on guesswork. It is more honest to say approximately four years old than to present a converted figure with false precision. When adopting, ask what the estimated age is based on and record it as an estimate, so later decisions are not built on a birth date nobody actually knows."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "To state a dog's age clearly, give the calendar age in years and months from the birth date where it is known, and say plainly if the birth date is estimated. If you use a human-equivalent conversion for fun or comparison, label it as a rough estimate and note that size and breed change the picture. Never let the converted number replace the real age in any record that matters.",
          "This page explains counting and conversion only; it makes no veterinary claims and cannot judge an individual dog's health, life stage or care needs. Questions about ageing, diet, exercise or health checks for a particular dog belong with a veterinarian who can examine the animal. A calculator can count the years exactly, but what those years mean for your dog is a question for professional advice. If you want a life-stage comparison for your own dog, a veterinarian who knows the dog's size, breed and health can give a far more sensible picture than any multiplier."
        ]
      }
    ]
  },
  "how-to-calculate-cat-age": {
    "answerBox": "To estimate a cat's age in human years, count the first year as about 15 human years, the second as about nine more, then add roughly four human years for each later cat year. This is only a rough comparison, not a veterinary assessment of health or lifespan.",
    "table": {
      "caption": "Common cat-to-human age estimate (rough guide only)",
      "headers": [
        "Cat age",
        "Estimated human equivalent",
        "How it is worked out"
      ],
      "rows": [
        [
          "1 year",
          "About 15 years",
          "First year counted as 15"
        ],
        [
          "2 years",
          "About 24 years",
          "15 + 9 for the second year"
        ],
        [
          "5 years",
          "About 36 years",
          "24 + (3 × 4) for years three to five"
        ],
        [
          "10 years",
          "About 56 years",
          "24 + (8 × 4) for years three to ten"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: a seven-year-old cat",
        "paragraphs": [
          "Suppose your cat is seven years old and you want a human-age comparison for a birthday card or a family conversation. Start with the first two years, which this common method counts as about 24 human years in total. That leaves five further cat years, from age three to age seven. Multiply those five years by four, giving 20, then add them to 24. The estimate is therefore about 44 human years, which you should present as approximate rather than exact.",
          "The same steps work for other adult ages, provided you know the cat's actual age reasonably well. For a four-year-old cat, the calculation is 24 plus two lots of four, giving about 32. For a twelve-year-old cat, it is 24 plus ten lots of four, giving about 64. Writing the steps out helps you spot simple slips, such as multiplying the whole age by four or forgetting that the first two years are treated differently from later years."
        ]
      },
      {
        "heading": "Why the first two years count for more",
        "paragraphs": [
          "Cats mature quickly at the start of life compared with people. A kitten can become physically mature and independent within its first year, while a human child of a similar developmental stage would be much older in calendar years. That is why simple multiplication by a single number does not fit well. The early years are weighted more heavily in the estimate, and later years are added at a slower, steadier rate to reflect adult ageing rather than rapid early development.",
          "Even so, the comparison is a communication aid, not a biological conversion. Two cats of the same age can differ in weight, activity, dental condition, indoor or outdoor lifestyle, and general health. Breed and size may also influence how a cat ages, although this simple chart does not separate cats by breed. Treat the human number as a way to picture life stage — young adult, middle-aged, or senior — rather than as a precise measure of the individual animal in front of you."
        ]
      },
      {
        "heading": "Common mistakes to avoid",
        "paragraphs": [
          "A frequent mistake is using the old rule that one cat year always equals seven human years. That would make a one-year-old cat equivalent to a seven-year-old child, which understates how mature the cat already is, and it would make a fifteen-year-old cat 105, which overstates the usual comparison. Another mistake is applying the adult formula to a young kitten by guessing fractions of a year without explaining that the result is especially rough during rapid growth and development.",
          "People also sometimes treat the estimate as a health verdict, saying a cat is doing well or badly purely because its converted age sounds high or low. The number cannot tell you whether teeth, kidneys, joints, weight, or behaviour need attention. Changes in appetite, drinking, litter habits, grooming, mobility, or sociability matter more than a chart. If you notice such changes, or you do not know the cat's age, a veterinarian can assess the cat directly; this article cannot."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Before sharing a converted age, check four things. First, confirm the cat's birth date or best estimated age, because rescue cats may only have an approximate age. Second, apply the first-two-years step before adding four per later year. Third, round the answer and use words such as about or roughly. Fourth, keep the purpose in proportion: the figure is useful for understanding life stage and planning routine care conversations, not for diagnosing illness, predicting lifespan, or deciding treatment.",
          "If the cat's age itself is unknown, do not reverse the formula and claim certainty from appearance alone. Size, coat, eyes, and teeth can give clues, but they vary between individuals and can be affected by past nutrition and health. A vet examination is the safer route for an unknown-age cat, especially before vaccination, neutering, insurance, or senior-care decisions. Used honestly, the chart is a friendly estimate; used as a medical claim, it goes beyond what it can support. If you are comparing two cats, convert both ages with the same method and compare the life stages rather than pretending the gap is exact. A small difference of one converted year is well within the roughness of the chart, especially when either cat's true birth date is only estimated from rescue or shelter records."
        ]
      }
    ]
  },
  "how-to-estimate-tree-age": {
    "answerBox": "You can estimate a tree's age by counting growth rings on a cut stump or core sample, or less accurately from trunk circumference divided by a species growth factor. Ring counts are usually closer, while circumference methods are rough because growth varies with species, soil, water, light, and competition.",
    "table": {
      "caption": "Ways to estimate tree age and what they show",
      "headers": [
        "Method",
        "Worked example",
        "Reliability"
      ],
      "rows": [
        [
          "Count rings on a stump",
          "42 clear rings counted from centre to bark",
          "Often close, if the centre is present and rings are readable"
        ],
        [
          "Core sample (increment borer)",
          "35 rings counted, centre missed by a few years",
          "Good estimate, but missing centre adds uncertainty"
        ],
        [
          "Circumference and growth factor",
          "62.8 inch circumference ÷ 3.14 ≈ 20 inch diameter; 20 × factor 5 ≈ 100 years",
          "Rough only; factor varies by species and site"
        ],
        [
          "Known planting date or photo",
          "Planted in 1998, so about 28 years old in 2026",
          "Strong if records are trustworthy"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example using circumference",
        "paragraphs": [
          "Imagine a garden tree with a trunk circumference of 62.8 inches, measured around the trunk at a consistent height above the ground, avoiding bumps, ivy, and low branches. Divide circumference by pi, about 3.14, to estimate diameter: 62.8 divided by 3.14 is 20 inches. If a suitable growth factor for that species and setting were 5, multiply diameter by that factor: 20 times 5 gives an estimated age of about 100 years. The arithmetic is simple; the uncertainty sits in the factor.",
          "That last point matters. A growth factor is not a universal constant like pi. It bundles together typical growth for a species under particular conditions, and real trees rarely grow at a perfectly steady rate. A tree with open light, good soil, and regular water may reach the same diameter much sooner than a shaded tree competing with neighbours. So present the result as an estimate with a wide margin, and say which factor and measurement you used so someone else can check it."
        ]
      },
      {
        "heading": "Counting rings more directly",
        "paragraphs": [
          "Where a tree has already been felled, counting annual growth rings on the stump is usually the most direct method available to a non-specialist. Start at the centre and count outward to the bark, marking every tenth ring lightly so you do not lose your place. In many temperate trees, one light-and-dark pair represents roughly one year of growth. If the centre is rotten, hollow, or missing, your count is a minimum age rather than the full age of the tree.",
          "An increment borer can extract a thin core from a living tree so rings can be counted without felling it, but this is specialist work. Drilling incorrectly can wound the tree, and reading narrow or missing rings takes experience. For a protected, valuable, or disputed tree, an arborist is the right person to ask. Do not cut into a living tree just to satisfy curiosity, and never assume permission to sample a tree on land you do not own."
        ]
      },
      {
        "heading": "Common mistakes in tree-age estimates",
        "paragraphs": [
          "The biggest mistake is measuring circumference inconsistently and then treating the answer as precise. Measuring over a root flare, a swelling, ivy, or a low fork inflates the circumference and therefore the estimated age. Measuring at different heights on different visits also makes comparisons meaningless. Record the height and position you used, take the tape snugly around the trunk without digging into bark, and repeat the measurement once to check you did not misread the tape or let it sag.",
          "Another mistake is borrowing a growth factor for the wrong species or a very different climate. Fast-growing species and slow-growing species can reach the same trunk size at very different ages, and street trees in compacted soil may grow differently from woodland trees. Historical photos, planting records, maps, and local knowledge can sometimes narrow the range better than a formula. If sources disagree, report a range and explain the disagreement instead of picking the most impressive number."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Use this checklist before quoting an age. Identify the species if you can. Measure circumference carefully at a recorded height, calculate diameter by dividing by 3.14, and choose a growth factor that genuinely matches the species and setting. Cross-check against any planting record, old photograph, or ring count you legitimately have. Finally, round sensibly and use language such as estimated or approximately, because a result like 97.4 years implies a precision the method cannot deliver.",
          "Remember what the estimate cannot do. It cannot prove a tree is ancient, protected, safe, or unsafe, and it should not be the sole basis for felling, preservation, insurance, or boundary decisions. Age also says little by itself about health: a younger tree can be diseased and an older tree can be sound. If the answer affects safety, property, or a protected tree, get a qualified arborist to inspect it rather than relying on a circumference calculation. If neighbours or previous owners remember planting, pruning, storm damage, or an extension built beside the tree, write those memories down with dates where possible. Such local history can support or challenge the measurement, and it is often more useful than arguing over a small difference produced by two slightly different growth factors chosen from a table."
        ]
      }
    ]
  },
  "how-to-read-tire-age-code": {
    "answerBox": "On most modern tires, read the last four digits of the DOT code on the sidewall: the first two digits are the week of manufacture and the last two are the year. For example, 1219 means week 12 of 2019. Check every tire, including the spare, before judging age.",
    "table": {
      "caption": "Reading the last four digits of a DOT tire code (WWYY)",
      "headers": [
        "Code ending",
        "Week",
        "Year made"
      ],
      "rows": [
        [
          "1219",
          "Week 12",
          "2019"
        ],
        [
          "0524",
          "Week 05",
          "2024"
        ],
        [
          "4723",
          "Week 47",
          "2023"
        ],
        [
          "0100",
          "Week 01",
          "2000 (four-digit code; see pre-2000 note below)"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: finding and reading the code",
        "paragraphs": [
          "Look on the tire sidewall for letters beginning with DOT, followed by a series of characters. The date is in the last four digits, often grouped separately at the end. If those digits are 4723, split them into two pairs: 47 is the week of the year and 23 is the year, so the tire was made in week 47 of 2023. If the ending is 0524, that is week 05 of 2024, not May 2024 and not the fifth month.",
          "Check all four road tires and the spare, because they may not match. A car can have newer front tires, older rear tires, and a spare that has sat unused for years. The full DOT code may be on only one side of the tire, so if you cannot find the date on the outward-facing sidewall, it may be on the inward side. A torch and a phone photo can help you read small raised lettering without guessing."
        ]
      },
      {
        "heading": "The pre-2000 three-digit problem",
        "paragraphs": [
          "Before 2000, many tires used only three digits for the date: two for the week and one for the year. That creates ambiguity, because a code ending in 129 could mean week 12 of a year ending in 9, but the decade is not shown in those three digits alone. Context, tire condition, and other markings matter, and an apparently old three-digit code should be treated with great caution rather than decoded optimistically to a recent year.",
          "Modern four-digit codes remove that particular decade ambiguity by showing the full two-digit year. Even then, read carefully: worn lettering can make digits hard to distinguish, and a partly hidden code can lead to the wrong week or year. If the code is unreadable, do not invent a date from tread depth or appearance. Ask a tire professional to inspect it, especially before buying a used car or used tires where age affects value and safety."
        ]
      },
      {
        "heading": "Common mistakes when judging tire age",
        "paragraphs": [
          "A common mistake is reading the first digits of the DOT sequence instead of the last four, or confusing the date code with size markings such as the tire's width, profile, and rim diameter. Another is assuming deep tread means a young tire. A little-used spare or a low-mileage car can have plenty of tread on rubber that is nevertheless old. Storage conditions, sunlight, heat, cracking, bulges, repairs, and uneven wear also matter alongside the date.",
          "People also sometimes check only one tire and assume the rest are the same age. Replacements are often fitted in pairs, and a previous owner may have replaced a single damaged tire. Write down each code separately, note which position it came from, and compare them. If one tire is much older than the others, ask why before a long journey. The date code gives manufacture age, not the date the tire was first fitted to the vehicle."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Use a simple checklist. Find the DOT marking on each tire, identify the last four digits, split them as week then year, and record the result for every position including the spare. Look over the sidewalls and tread for cracks, cuts, bulges, exposed cord, and uneven wear while you are there. Check pressures against the vehicle placard rather than the maximum printed on the tire, and note anything you cannot read instead of guessing.",
          "The code tells you when the tire was made; it does not by itself certify that a tire is safe or unsafe today. Guidance on replacement age varies by vehicle maker, tire maker, use, and local rules, so follow the instructions for your vehicle and tires and seek professional advice for old, damaged, or doubtful tires. If in doubt before a motorway trip or a purchase, an inspection is cheaper than discovering a problem at speed. Photograph each code before you leave the car, because raised lettering that looked clear in daylight can be hard to recall accurately later. Keep the photos with service records, and repeat the check when buying the car, rotating tires, fitting a spare, or preparing for a long trip, since a replacement tire changes the set you thought you knew."
        ]
      }
    ]
  },
  "what-is-fitness-age": {
    "answerBox": "Fitness age is a model-based estimate that compares measures such as aerobic fitness, often estimated VO2 max, with typical values for different chronological ages. If your fitness age is lower than your real age, the model rates your fitness as typical of a younger group; it is not a diagnosis.",
    "table": {
      "caption": "Illustrative fitness-age comparison (model estimate, not a medical result)",
      "headers": [
        "Chronological age",
        "Estimated fitness age",
        "What the comparison suggests"
      ],
      "rows": [
        [
          "40 years",
          "35 years",
          "Model rates aerobic fitness like a typical younger group"
        ],
        [
          "40 years",
          "40 years",
          "Model rates aerobic fitness near the typical value for that age"
        ],
        [
          "40 years",
          "47 years",
          "Model rates aerobic fitness like a typical older group"
        ],
        [
          "55 years",
          "49 years",
          "Model rates aerobic fitness below chronological age, still only an estimate"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: reading the number sensibly",
        "paragraphs": [
          "Suppose you are 40 years old and a calculator or wearable gives a fitness age of 35. That does not mean your body, organs, or medical risk are literally those of a 35-year-old. It means the inputs the model used, commonly an estimate of aerobic capacity along with age, sex, and sometimes resting heart rate or activity, produced a value the model associates with a typical 35-year-old. The five-year gap is a comparison, not a certificate of youth.",
          "If the same person later improves regular exercise, sleep, or other habits and the estimate moves to 34, the change may be encouraging as a trend. Even then, small movements can come from measurement noise: a different test day, illness, heat, caffeine, a poorly fitting heart-rate sensor, or a changed input such as body weight. Look at the direction over weeks and months rather than celebrating or worrying about a single day's number."
        ]
      },
      {
        "heading": "What goes into the estimate",
        "paragraphs": [
          "Different tools use different inputs, so two fitness ages are not always comparable. Some models centre on estimated VO2 max, which is a measure of how much oxygen the body can use during hard exercise. Others add resting heart rate, waist measurement, activity level, smoking status, or answers to a questionnaire. A laboratory exercise test measures aerobic capacity more directly than a wrist device, while a questionnaire depends heavily on honest and accurate answers.",
          "Because the recipe varies, always ask what the tool actually measured. A number based on a measured exercise test deserves more weight than one guessed from a few self-reported answers, and neither replaces medical assessment. If a tool will not explain its inputs or limitations, treat its output as entertainment or rough motivation. Comparing your number with a friend's number from a different app, using different inputs, is especially misleading."
        ]
      },
      {
        "heading": "Common mistakes and overclaims",
        "paragraphs": [
          "The most common mistake is treating fitness age as a diagnosis or a guarantee. A low fitness age does not rule out high blood pressure, diabetes, heart disease, joint problems, or other conditions, and a high fitness age does not prove you are ill. It is one modelled comparison, usually focused on aerobic fitness, while health is much broader. Symptoms such as chest pain, unusual breathlessness, fainting, or palpitations need medical attention regardless of what an app says.",
          "Another mistake is chasing the number with sudden, excessive training. Trying to force a younger score through punishing workouts, training while ill, or ignoring pain can cause injury and set progress back. Gradual, consistent activity that you can sustain is the safer interpretation of the feedback. Also avoid entering flattering but false inputs, such as overstating weekly exercise; that only makes the estimate less useful to you and can hide a trend you wanted to track."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Before using a fitness-age result, check the inputs for errors, note which tool produced it, and record the date and conditions. Repeat measurements in a similar way if you want a trend, and compare like with like rather than switching apps. Pair the number with broader markers you and, where appropriate, a clinician care about, such as blood pressure, strength, mobility, sleep, and how exercise actually feels. Keep the claim modest: estimate, model, comparison.",
          "Fitness age can be a useful motivational shorthand for aerobic fitness, but it is not your biological age in any complete sense and it is not medical advice. Age, sex, disability, medication, pregnancy, chronic conditions, and testing conditions can all affect inputs and interpretation. If you are starting exercise after a long break or have a health condition, get appropriate medical guidance first, then let the estimate serve as one rough progress signal among many. It also helps to write down the main inputs beside the score, such as the test used, recent illness, and whether heart rate came from a chest strap, watch, or manual entry. Without that context, a later change looks mysterious and may be credited to training when it really came from a different device, a better night of sleep, cooler weather, or simply a more accurate measurement that day."
        ]
      }
    ]
  },
  "age-calculation-formulas-explained": {
    "answerBox": "Age can be calculated as calendar years, months, and days from a birth date, or as total elapsed days between two dates. Weeks are total days divided by seven. The calendar method matches birthdays and anniversaries, while total days is better for exact intervals, durations, and comparisons.",
    "table": {
      "caption": "Hand-checked age calculation examples",
      "headers": [
        "Dates",
        "Calendar age",
        "Total days and weeks"
      ],
      "rows": [
        [
          "15 Jan 2000 to 23 Dec 2026",
          "26 years, 11 months, 8 days",
          "9,839 days; 9,839 ÷ 7 ≈ 1,405.57 weeks"
        ],
        [
          "10 Jun 1990 to 10 Jun 2026",
          "36 years exactly",
          "13,149 days; 13,149 ÷ 7 ≈ 1,878.43 weeks"
        ],
        [
          "29 Feb 2020 to 29 Feb 2024",
          "4 years exactly",
          "1,461 days; 1,461 ÷ 7 ≈ 208.71 weeks"
        ],
        [
          "1 Jan 2026 to 8 Jan 2026",
          "7 days",
          "7 days; 7 ÷ 7 = 1 week"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: calendar years, months, and days",
        "paragraphs": [
          "Take a birth date of 15 January 2000 and a target date of 23 December 2026. First count whole years: from 15 January 2000 to 15 January 2026 is 26 years. Then count whole months from 15 January 2026 to 15 December 2026, which is 11 months. Finally count the remaining days from 15 December to 23 December, which is 8 days. The calendar age is therefore 26 years, 11 months, and 8 days on that target date.",
          "This borrowing-style method mirrors how people talk about birthdays, but months have different lengths, so care is needed near month ends. If the target day is earlier in the month than the birth day, you borrow a month and count days from the previous month's length. Leap years add 29 February in years divisible by four, with century exceptions, which is why a date calculator is safer than mental arithmetic for legal, medical, or official deadlines."
        ]
      },
      {
        "heading": "Total days, weeks, and other units",
        "paragraphs": [
          "Total days answers a different question: how many days elapsed between two dates, regardless of birthdays. From 15 January 2000 to 23 December 2026 is 9,839 days. Weeks are then total days divided by seven, so 9,839 divided by 7 is about 1,405.57 weeks. The decimal part matters: it represents leftover days, not a fraction to discard silently. If you need whole weeks and remaining days, 1,405 weeks is 9,835 days, leaving 4 days over.",
          "Hours, minutes, and seconds are usually derived from total days only when times of birth and target times are known or assumed. Multiplying days by 24 gives hours for complete day intervals, but a person born in the evening has not lived the same number of hours at breakfast on a given date as someone born in the morning. If a tool shows exact hours or seconds from dates alone, it is assuming midnight or another convention, and that assumption should be stated."
        ]
      },
      {
        "heading": "Common mistakes in age formulas",
        "paragraphs": [
          "A frequent mistake is subtracting years only, so someone born in December 2000 is called 26 throughout 2026 even before their birthday. Another is treating every month as 30 days or every year as 365 days, which drifts around leap years and month lengths. Dividing total days by 365 can estimate years for rough purposes, but it will disagree with birthday-based age near the boundary, and that disagreement matters for eligibility rules tied to a specific birthday.",
          "Leap-day birthdays need special care. A person born on 29 February 2020 reaches four years on 29 February 2024, an interval of 1,461 days because it includes the leap day at the end. In non-leap years, when that birthday is observed legally or socially can depend on jurisdiction and context, often 28 February or 1 March. A formula cannot settle that convention for you; check the rule that applies to your document or deadline."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Before trusting a result, check the birth date and target date are entered in the right order and format, especially where day and month can be swapped. Decide whether you need calendar age, total days, or weeks, because each answers a different question. Test a known case, such as exactly one week from 1 January to 8 January, and confirm the tool returns seven days. For official use, confirm whether the deadline counts the birthday itself as reached at start of day or at birth time.",
          "Formulas are exact only about the dates and conventions fed into them. They cannot correct a wrong birth record, resolve time-zone differences around midnight, or decide legal age rules that vary by place and purpose. Keep the inputs visible when you share a result, so another person can reproduce it. A clear statement such as age on 23 December 2026, calculated from 15 January 2000, prevents most arguments about why two calculators appear to disagree. When showing your working, keep the birth date, target date, and unit together in one line so the result can be checked quickly. Many apparent calculator errors disappear once those three items are visible, because the real problem was a swapped day and month, a target date set to today by default, or a total-days answer compared with a calendar-age answer."
        ]
      }
    ]
  },
  "age-calculator-vs-date-calculator": {
    "answerBox": "An age calculator starts from a birth date and tells you how old someone is on a chosen date, usually in years, months, and days. A date calculator is broader: it finds the interval between any two dates or adds and subtracts days, weeks, or months from a date.",
    "table": {
      "caption": "Age calculator compared with date calculator",
      "headers": [
        "Feature",
        "Age calculator",
        "Date calculator"
      ],
      "rows": [
        [
          "Starting point",
          "A birth date",
          "Any start date"
        ],
        [
          "Typical question",
          "How old is this person on 23 Dec 2026?",
          "How many days between two dates, or what date is 90 days later?"
        ],
        [
          "Example result",
          "Born 15 Jan 2000: 26 years, 11 months, 8 days on 23 Dec 2026",
          "15 Jan 2000 to 23 Dec 2026 is 9,839 days"
        ],
        [
          "Best for",
          "Birthdays, eligibility, life-stage milestones",
          "Deadlines, durations, scheduling, adding or subtracting periods"
        ]
      ]
    },
    "sections": [
      {
        "heading": "Worked example: same dates, different questions",
        "paragraphs": [
          "Suppose someone was born on 15 January 2000 and you are checking 23 December 2026. An age calculator answers in calendar terms: 26 years, 11 months, and 8 days, because it counts whole years to the last birthday, then whole months, then remaining days. That format is natural for birthdays, school or pension eligibility, insurance age bands, and any rule that turns on reaching a particular birthday rather than on a raw count of days.",
          "A date calculator using the same two dates would more likely report the interval as 9,839 days, or about 1,405.57 weeks. It could also answer the reverse kind of question, such as what date falls 90 days after 23 December 2026, which an age calculator is not designed to do. Neither answer is wrong; they are different representations. The mistake is using one representation where the other is required and then treating the mismatch as an error."
        ]
      },
      {
        "heading": "When each tool is the right choice",
        "paragraphs": [
          "Choose an age calculator when the start date is a birth date and the output must read as age. It handles the birthday boundary for you, so a person is not shown as a year older before the anniversary arrives. It is also clearer for comparing ages of children, checking age on a future event date, or expressing age in years and months for a baby or toddler, where total days alone would be hard for most readers to interpret.",
          "Choose a date calculator when the task is about intervals and deadlines. Examples include counting days between contract dates, finding a date a set number of weeks after a start date, checking how long a project ran, or working out a notice period. A good date calculator should make clear whether endpoints are included or excluded, because counting both the first and last day gives a result one higher than the simple elapsed-days difference between the same dates."
        ]
      },
      {
        "heading": "Common mistakes when switching tools",
        "paragraphs": [
          "A common mistake is entering dates in the wrong format, especially swapping day and month where both numbers are twelve or below. Another is comparing an age calculator's years-months-days result with a date calculator's total days and assuming one must be broken. Convert carefully instead: total days divided by seven gives weeks, but years from days require leap-year handling, so dividing by 365 is only approximate and can disagree near birthdays.",
          "People also forget the target date. Age today, age at last birthday, age at next birthday, and age on an application closing date are four different answers from the same birth date. Write the target date beside any result you share. For deadlines, check the governing rule as well: some rules count clear days, exclude weekends or holidays, or treat a birthday as reached at a specific time, none of which a generic calculator can decide for you."
        ]
      },
      {
        "heading": "Checklist and limitations",
        "paragraphs": [
          "Before choosing, ask three questions. Is one date a birth date? Do I need the answer as years, months, and days, or as a total interval? Am I adding or subtracting a period to find a new date? If the first two point to age, use an age calculator; if you need intervals or date arithmetic, use a date calculator. Then sanity-check with a simple case, such as seven days from 1 January to 8 January equalling one week.",
          "Both tools are only as reliable as their inputs and conventions. Neither can fix a wrong birth record, resolve day-month format confusion for you, or settle legal questions about leap-day birthdays, time zones, or inclusive counting. For official, legal, medical, or financial deadlines, confirm the applicable counting rule and keep a record of the dates entered. Used for the right question, each tool is simple and accurate; used interchangeably without thought, they create avoidable confusion. If a form asks for age at a future event, set the age calculator to that event date rather than using today's age and guessing. If a contract asks for a period in days, use the date calculator and check its counting convention against the contract wording. Matching the tool to the wording of the question prevents most avoidable disputes about dates."
        ]
      }
    ]
  }
};
