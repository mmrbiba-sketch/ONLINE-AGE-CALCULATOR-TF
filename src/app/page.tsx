import Link from "next/link";
import { AgeCalculatorExperience } from "@/components/age-calculator-experience";
import { AgePhotoCarousel } from "@/components/age-photo-carousel";
import { calculatorTools } from "@/lib/tools";

export default function Home() {
  return (
    <main>
      <section
        aria-labelledby="hero-title"
        className="hero-section home-hero-section"
      >
        <div aria-hidden="true" className="hero-pattern" />
        <div aria-hidden="true" className="hero-decorations">
          <span className="decoration-cake">🎂</span>
          <span className="decoration-calendar">🗓️</span>
          <span className="decoration-balloon decoration-balloon-one">🎈</span>
          <span className="decoration-balloon decoration-balloon-two">🎈</span>
          <span className="decoration-confetti decoration-confetti-one">✦</span>
          <span className="decoration-confetti decoration-confetti-two">✧</span>
          <span className="decoration-sparkle decoration-sparkle-one">✦</span>
          <span className="decoration-sparkle decoration-sparkle-two">✦</span>
        </div>
        <div className="hero-inner home-hero-inner">
          <div className="home-hero-left">
            <div className="hero-copy">
              <p className="eyebrow">
                <span aria-hidden="true">✦</span>
                <span className="hero-eyebrow-line">A BRIGHTER WAY TO KNOW YOUR AGE BY ONLINE</span>
                <span className="hero-eyebrow-line">AGE CALCULATOR</span>
              </p>
              <h1 id="hero-title">
                <span className="hero-title-line">Online</span>{" "}
                <span className="gradient-text hero-title-line">Age Calculator</span>
              </h1>
              <p className="hero-subtitle">
                Find your exact age in years, months, and days at today or any
                age-at date, with totals in every unit, your next birthday and
                the weekday you were born.
              </p>
              <p className="direct-answer">
                Quick answer: an online age calculator compares a date of birth
                with today or another age-at date and returns completed years,
                months and days, total months, weeks, days, hours, minutes and
                seconds, the next birthday, and the weekday of birth.
              </p>
              <div aria-label="Calculator benefits" className="hero-badges">
                <span className="free-badge">
                  <span aria-hidden="true">✓</span> 100% Free of Cost
                </span>
                <span className="hero-proof-badge">
                  <span aria-hidden="true">♡</span> Free &amp; Secure
                </span>
                <span className="hero-proof-badge">
                  <span aria-hidden="true">⚡</span> Instant Result
                </span>
              </div>
            </div>
            <AgePhotoCarousel />
          </div>
          <div className="home-hero-right">
            <h2 className="tool-network-heading">
              How Our Age Calculator Tools Are Connected
            </h2>
            <AgeCalculatorExperience />
          </div>
        </div>
      </section>

      <section aria-labelledby="overview-title" className="content-section overview-section">
        <div className="content-copy">
          <p className="eyebrow">Overview</p>
          <h2 id="overview-title">A clear answer to “how old am I?”</h2>
          <p>
            Age seems like a simple number until you need to express it precisely. A
            birthday marks another completed year, but the time between birthdays also
            includes months and days. This online age calculator works from your
            calendar date of birth and an age-at date (today by default) to
            give you that fuller breakdown. Enter the day, month, and year,
            choose Calculate Age, and the result appears in a separate,
            easy-to-read view where the age-at date can be changed to a past
            or future date.
          </p>
          <p>
            The calculator counts complete calendar years first, then complete
            calendar months, and finally the remaining days. It does not estimate a
            month as a fixed number of days or a year as 365 days for the age
            breakdown. Calendar months have different lengths, and leap years add an
            extra date in February. Respecting those calendar boundaries makes the
            displayed years, months, and days useful for ordinary date comparisons.
          </p>
          <p>
            Separate totals give other ways to understand the elapsed time:
            total months, weeks and remaining days, total days, and hours,
            minutes and seconds counted from whole calendar days on a
            date-only basis. The result also shows the next birthday with the
            days remaining and the weekday of birth, and can be copied in one
            tap.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="benefits-title"
        className="content-section tinted-section benefit-section"
      >
        <div className="content-copy">
          <p className="eyebrow">Benefits</p>
          <h2 id="benefits-title">A practical age result, without the mental arithmetic</h2>
          <p>
            The tool is designed to make a common date calculation understandable.
            It keeps the original birth date visible in the result view, labels each
            part of the age, and lets you adjust an input to recalculate immediately.
            There is no need to count birthdays on a calendar or subtract month
            numbers by hand.
          </p>
          <p>
            The separate Years, Months, and Days cards make the result easier to
            scan than a single difficult-to-read number. Each value is calculated
            from calendar boundaries, while the result line describes the complete
            interval in plain language. This format is useful for family records,
            personal planning, and forms that ask for an age in more than one unit.
            The original date stays available, so a typographical mistake can be
            corrected without starting over.
          </p>
          <p>
            Because every month can have a different length, the calculator does not
            assume that a month contains 30 days or that a year contains exactly
            365. It validates real calendar dates, stops at future birthdays rather
            than creating a negative age, and applies the same clamped-month and
            leap-day conventions consistently. That combination gives you a clear
            human result and a separate day total without mixing the two methods.
          </p>
          <p>
            The tool also keeps the answer easy to use across devices. The same
            result remains visible without forcing a reload, and the input fields
            stay large enough to edit on a phone, tablet, or desktop. It is not
            necessary to create an account or submit personal information merely
            to perform a date comparison.
          </p>
        </div>
        <div className="benefit-grid">
          <article className="info-card">
            <span aria-hidden="true">01</span>
            <h3>Calendar-aware results</h3>
            <p>
              Months are counted by calendar position, with the day clamped to the
              last valid day when a month is shorter. This handles dates such as the
              thirty-first without pretending every month has the same length.
            </p>
          </article>
          <article className="info-card">
            <span aria-hidden="true">02</span>
            <h3>One result, easy to edit</h3>
            <p>
              After calculation, a focused result view keeps your date fields
              available. Change a day, month, or year and the age breakdown updates
              without a reload, so you can correct a date or compare a nearby one.
            </p>
          </article>
          <article className="info-card">
            <span aria-hidden="true">03</span>
            <h3>Two useful ways to read time</h3>
            <p>
              Read completed years, months, and days for a human-friendly age. The
              additional total-days count can help when a form, project, or personal
              note asks for the elapsed number of days instead.
            </p>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="how-it-works-title"
        className="content-section guide-section"
        id="how-it-works"
      >
        <div className="content-copy">
          <p className="eyebrow">Guide</p>
          <h2 id="how-it-works-title">How the online age calculator works</h2>
          <p>
            You only need the date of birth for the main calculation. Enter the
            numbers in the labelled Day, Month, and Year fields, then select
            Calculate Age. The result view shows the completed age and keeps the
            fields editable. The age-at date defaults to the current local
            calendar date and can be changed in the result view.
          </p>
          <p>
            Begin with the Day field, move to Month, and finish with the four-digit
            Year. The input labels remove ambiguity about date order. If the
            selected year, month, or day is impossible, such as February 30, the
            calculator asks for a complete valid date instead of silently changing
            the birthday. Once valid values are entered, the result can be reviewed
            instantly and edited again when you need to check another date.
          </p>
          <p>
            The age-at date defaults to today&apos;s local calendar date. Change
            it to a past date to find the age on that day, or to a future date
            to plan for a birthday, school cutoff or event; it cannot be
            before the date of birth. Hours, minutes and seconds are counted
            from whole calendar days, not from a time of birth, so they are a
            date-only conversion rather than a live clock. No account, sign-up,
            or payment is required.
          </p>
          <p>
            Keep the birth date, day of birth, and selected year exactly as they
            appear on your source document. If you edit a value later, review the
            result again instead of assuming the previous total still applies.
            Every updated view uses the same calendar-date engine, so the cards,
            result sentence, and date summary remain consistent.
          </p>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span aria-hidden="true">01</span>
            <h3>Add your birthday</h3>
            <p>
              Read your date in day-month-year order and enter each part into its
              matching field. Check the month carefully if the source uses a
              different date format.
            </p>
          </article>
          <article className="step-card">
            <span aria-hidden="true">02</span>
            <h3>Calculate your age</h3>
            <p>
              The calculator validates both dates and compares the birth date
              with the age-at date, which defaults to today. An age-at date
              before the birth date receives a clear correction message.
            </p>
          </article>
          <article className="step-card">
            <span aria-hidden="true">03</span>
            <h3>Review the breakdown</h3>
            <p>
              Read years, months, and days, then check total months, weeks,
              days, hours, minutes and seconds, the next birthday and weekday
              of birth. Edit any input or copy the result straight away.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="formula-title" className="content-section tinted-section">
        <div className="content-copy">
          <p className="eyebrow">Formula</p>
          <h2 id="formula-title">The calendar method behind an age calculation</h2>
          <p>
            An age expressed in years, months, and days is a calendar interval. The
            calculator starts by finding the difference between the birth year and
            the current year, then checks whether the birthday has occurred in the
            current year. It next compares the month and day to determine how many
            whole months have passed since the most recent completed year.
          </p>
          <p>
            For a date of birth on the twenty-ninth, thirtieth, or thirty-first, the
            same day may not occur in every later month. To add a calendar month, the
            calculator keeps the day number when it exists; otherwise it uses the
            final valid day of that target month. The remaining days are counted
            between that clamped calendar date and the comparison date.
          </p>
          <p>
            This approach treats February according to the particular year. A
            twenty-ninth-of-February birthday reaches its non-leap-year anniversary
            on February 28 for this calculator. That explicit convention avoids
            changing the result based on a hidden assumption about whether a birthday
            should move into March.
          </p>
        </div>
        <div className="formula-panel">
          <span>Calendar age</span>
          <strong>Complete years + complete months + remaining days</strong>
          <p>Each part is derived from valid dates on the Gregorian calendar.</p>
        </div>
      </section>

      <section aria-labelledby="simple-formula-title" className="content-section">
        <div className="content-copy">
          <p className="eyebrow">Simple Formula</p>
          <h2 id="simple-formula-title">A simple way to think about the result</h2>
          <p>
            Imagine moving forward from your birth date in calendar-sized steps.
            First move by as many complete years as possible without passing today.
            From that anniversary, move by as many complete months as possible.
            Finally, count the days between the last month boundary and today. The
            three step sizes become the years, months, and days shown in the result.
          </p>
          <p>
            For example, a birth date on June 15 and a comparison date on December 15
            have six complete months between the last June anniversary and December.
            If the comparison date were December 14 instead, the sixth complete
            month would not yet have elapsed; the remaining interval would be
            expressed using the preceding month boundary and days. The calculation
            follows actual dates rather than rounding a partial month up.
          </p>
          <p>
            Total days are calculated separately by counting the number of midnight
            boundaries between the two dates. They should not be reconstructed by
            multiplying the displayed years by 365 and the displayed months by 30:
            leap days and month lengths make that shortcut inaccurate. Treat the
            calendar breakdown and total days as two complementary descriptions of
            the same date interval.
          </p>
        </div>
      </section>

      <section aria-labelledby="examples-title" className="content-section tinted-section">
        <div className="content-copy">
          <p className="eyebrow">Examples</p>
          <h2 id="examples-title">Examples of calendar age results</h2>
          <p>
            These examples illustrate why the month-and-day portion is calculated
            from calendar boundaries. They also serve as clear checks when you are
            entering dates or comparing the result with another date tool.
          </p>
          <p>
            Calendar examples are most useful when they make the reference date
            explicit. For a fair comparison, write down both dates, confirm the day
            and month order, and decide whether the end date is today or a date in
            the past. The displayed calendar age answers how much complete calendar
            time has elapsed; total days answers a separate counting question. A
            leap-day anniversary and a month-end date are especially helpful checks
            because they reveal hidden rounding assumptions.
          </p>
        </div>
        <div className="example-grid">
          <article className="info-card">
            <h3>Same day of the month</h3>
            <p>
              From June 15, 1990 to December 15, 2026, the calendar interval is 36
              years, 6 months, and 0 days. The date difference is 13,332 days.
            </p>
          </article>
          <article className="info-card">
            <h3>A February 29 birthday</h3>
            <p>
              From February 29, 2000 to February 28, 2026, using February 28 as the
              non-leap-year anniversary gives 26 years, 0 months, and 0 days.
            </p>
          </article>
          <article className="info-card">
            <h3>Across a short month</h3>
            <p>
              From January 31, 2025 to March 1, 2025, one complete clamped month
              reaches February 28. One additional day reaches March 1, giving 0
              years, 1 month, and 1 day.
            </p>
          </article>
          <article className="info-card">
            <h3>Before an upcoming birthday</h3>
            <p>
              If someone was born on November 20 and today is November 19, the
              calculator has not yet counted the next whole year. The result remains
              one calendar day short of that birthday, rather than rounding up.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="accuracy-title" className="content-section">
        <div className="content-copy">
          <p className="eyebrow">Accuracy</p>
          <h2 id="accuracy-title">What makes a date result accurate?</h2>
          <p>
            A reliable result begins with a valid date. The day must exist in the
            selected month and year: February 30, for example, is not a date. The
            calculator checks calendar validity before calculating. It also checks
            that the birth date is not later than today, and it presents a friendly
            error instead of returning a negative age.
          </p>
          <p>
            Time-zone offsets can create confusing differences when software
            converts a date-only value into a timestamp. This calculator compares
            calendar dates using UTC day numbers internally, while its reference
            date is obtained from the browser&apos;s local calendar. That separation
            keeps the age calculation based on whole dates instead of the time of
            day or daylight-saving changes.
          </p>
          <p>
            Leap years are accounted for through the valid number of days in each
            month. Month addition is clamped at the destination month&apos;s final
            day, and the selected February 28 anniversary convention is tested.
            Automated unit tests cover the standard anniversary, leap-day, and
            January month-end examples listed on this page.
          </p>
        </div>
      </section>

      <section aria-labelledby="details-title" className="content-section tinted-section">
        <div className="content-copy">
          <p className="eyebrow">Details</p>
          <h2 id="details-title">A few details about interpreting your age</h2>
          <p>
            Years, months, and days are calendar units, not fixed durations. A
            calendar year can contain 365 or 366 days. A calendar month can contain
            28, 29, 30, or 31 days. As a result, a date-based age can be described
            precisely with calendar components, while converting those components
            to a single number of days requires counting the dates themselves.
          </p>
          <p>
            The total-days value is the elapsed count between the birth date and
            today, with the birth date treated as the starting boundary. It is not
            an inclusive count of every named date touched by the interval. This is
            the common date-difference convention used by the calculator, and it
            explains why the day count for a same-day interval is zero.
          </p>
          <p>
            Make sure that you enter the date in the displayed order. A value such as
            04/05 can mean April 5 in one format and May 4 in another. The separate
            Day and Month labels are intended to remove that ambiguity. If you are
            checking an official record, use the date format required by that record
            rather than interpreting an unlabeled numeric string.
          </p>
        </div>
      </section>

      <section aria-labelledby="relationships-title" className="content-section">
        <div className="content-copy">
          <p className="eyebrow">Relationships</p>
          <h2 id="relationships-title">How age connects to dates and milestones</h2>
          <p>
            Age relates a starting date to a later date. A birthday is the yearly
            calendar milestone used in ordinary conversation, while a month-and-day
            interval can describe time between any two dates. The same calendar
            arithmetic is useful for understanding elapsed time, anniversary dates,
            and the distance between a date of birth and a planned event.
          </p>
          <p>
            Age is not interchangeable with school eligibility, medical development,
            legal status, or a pet&apos;s life stage. Those subjects can depend on
            location-specific cutoffs, professional guidance, or different
            conventions. The general online age calculator reports elapsed calendar
            time only. Use a dedicated tool or an appropriate professional source
            when a decision depends on a specialized definition.
          </p>
          <p>
            The homepage links to separate calculators for baby age, school age,
            lunar age, pets, trees, Korean age, tire age, chronological age, and age
            difference. Each specialized subject can require its own assumptions.
            Its dedicated page should explain those assumptions rather than silently
            mixing them into a general birth-date calculation.
          </p>
        </div>
      </section>

      <section aria-labelledby="applications-title" className="content-section tinted-section">
        <div className="content-copy">
          <p className="eyebrow">Applications</p>
          <h2 id="applications-title">Everyday reasons to calculate an exact age</h2>
          <p>
            People often want a quick age breakdown when preparing a birthday note,
            checking an anniversary, completing a personal timeline, or satisfying
            a form that requests age in years and months. A clear result can also
            help compare two calendar dates without repeatedly counting forward
            through months by hand.
          </p>
          <p>
            Parents and caregivers may use a calendar age to organize personal
            records or understand the time between family milestones. The result is
            a date calculation, not a medical assessment or developmental
            recommendation. For health, nutrition, growth, or treatment questions,
            rely on a qualified clinician and guidance applicable to the individual.
          </p>
          <p>
            Students, writers, and researchers may use the total-days count for
            simple date arithmetic, then use the calendar breakdown to explain it in
            ordinary language. Event planners can set the age-at date to a
            future milestone to see the exact age on that day and how many
            days remain until the next birthday.
          </p>
          <p>
            The most useful habit is to check the input before acting on a result.
            Confirm the year, read the day and month labels, and make sure the
            calculation matches the date convention required by your task. A
            calculator can simplify arithmetic, but it cannot determine which
            personal, legal, health, or organizational rule should apply.
          </p>
        </div>
      </section>

            <section aria-labelledby="child-age-title" className="content-section tinted-section" id="child-age">
        <div className="content-copy">
          <p className="eyebrow">Child age calculator</p>
          <h2 id="child-age-title">Calculate a child&apos;s exact age</h2>
          <p>
            To calculate a child&apos;s age, enter the child&apos;s date of birth
            in the calculator above. The result shows completed years, months
            and days, plus total months and weeks, which is the exact calendar
            age used for school forms, sports groups and birthday planning.
            Set the age-at date to a school cutoff, sports-group date or
            future birthday to check the child&apos;s age on that exact day.
          </p>
          <p>
            For a baby, use the{" "}
            <a href="/baby-age-calculator">baby age calculator</a> for age in
            months and weeks plus corrected age. For school entry, use the{" "}
            <a href="/school-age-calculator">school age calculator</a> to
            check age on a cutoff date. Our guides explain{" "}
            <Link href="/blog/when-do-children-start-school">
              how to check a child&apos;s school starting age
            </Link>{" "}
            and{" "}
            <Link href="/blog/baby-age-in-weeks-and-months">
              tracking a baby&apos;s age in weeks and months
            </Link>
            .
          </p>
        </div>
      </section>
<section aria-labelledby="more-calculators-title" className="content-section more-tools-section">
        <div className="content-copy">
          <p className="eyebrow">More Calculators</p>
          <h2 id="more-calculators-title">Explore the other age tools</h2>
          <p>
            All nine linked devices in the hero open live calculator pages. These
            text links provide another route to the same tools and keep the homepage
            useful when you are browsing by topic.
          </p>
        </div>
        <ul className="tool-text-links">
          {calculatorTools.map((tool) => (
            <li key={tool.name}>
              <Link href={tool.href}>{tool.name} Age Calculator</Link>
            </li>
          ))}
        </ul>
        <p className="content-copy more-tools-note">
          Chronological age is one of the nine homepage tools. Each calculator
          explains its method, shows the calculator in its hero, and links back to
          related resources. For two birth dates, use the{" "}
          <Link href="/age-difference-calculator">
            age calculator between two dates
          </Link>{" "}
          to find who is older and the exact difference. Popular guides:{" "}
          <Link href="/blog/how-to-calculate-your-age">
            how to calculate your age
          </Link>
          ,{" "}
          <Link href="/blog/how-old-am-i-in-days">how old am I in days</Link>,{" "}
          <Link href="/blog/how-old-am-i-in-weeks">how old am I in weeks</Link>
          ,{" "}
          <Link href="/blog/how-old-am-i-in-months">
            how old am I in months
          </Link>
          ,{" "}
          <Link href="/blog/age-calculation-formulas-explained">
            age calculation formulas explained
          </Link>
          ,{" "}
          <Link href="/blog/age-calculator-vs-date-calculator">
            age calculator vs. date calculator
          </Link>
          ,{" "}
          <Link href="/blog/leap-year-birthday-age-calculation">
            leap-day birthday age calculation
          </Link>{" "}
          and <Link href="/blog/what-is-fitness-age">what is fitness age</Link>.
        </p>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Online Age Calculator",
              alternateName: "AgeCalc",
              url: "https://onlineagecalculator.online/",
              inLanguage: "en",
            },
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Online Age Calculator",
              alternateName: "AgeCalc",
              url: "https://onlineagecalculator.online/",
              applicationCategory: "UtilitiesApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires a modern web browser",
              isAccessibleForFree: true,
              featureList: [
                "Exact age in years, months and days",
                "Age at a past or future date",
                "Total months, weeks, days, hours, minutes and seconds",
                "Next birthday date and days remaining",
                "Weekday of birth",
                "Copy result",
              ],
              author: { "@type": "Person", name: "Tahir Faheem", url: "https://onlineagecalculator.online/about#tahir-faheem" },
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Online Age Calculator",
              alternateName: "AgeCalc",
              url: "https://onlineagecalculator.online/",
              logo: "https://onlineagecalculator.online/apple-touch-icon.png",
              email: "supportwebmaster899@gmail.com",
              contactPoint: {
                "@type": "ContactPoint",
                email: "supportwebmaster899@gmail.com",
                contactType: "customer support",
                availableLanguage: ["English"],
              },
              founder: {
                "@type": "Person",
                name: "Tahir Faheem",
                url: "https://onlineagecalculator.online/about#tahir-faheem",
              },
            },
          ]),
        }}
      />
    </main>
  );
}
