"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  calculateChronologicalDetails,
  type AgeBreakdown,
  type CalendarDate,
  type ChronologicalDetails,
} from "@/lib/age";
import { calculatorTools } from "@/lib/tools";
import { CalculatorFrame } from "./calculator-frame";
import {
  CalendarDateInputs,
  dateFromInputValues,
  dateInputValuesFromDate,
  type DateInputValues,
} from "./calendar-date-inputs";
import { useLocalCalendarDate } from "./use-local-calendar-date";

const emptyDate: DateInputValues = { day: "", month: "", year: "" };

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please check the date and try again.";
}

function formatAgePart(value: number, unit: "year" | "month" | "day"): string {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

function ToolIcon({ name }: { name: (typeof calculatorTools)[number]["name"] }) {
  if (name === "School") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <path d="M24 6 4 16l20 10 16-8v12h4V16L24 6Z" fill="#3f68c7" />
        <path d="M11 21v10c0 5 26 5 26 0V21l-13 7-13-7Z" fill="#5f85de" />
        <path d="M42 19v14" stroke="#f4b83f" strokeLinecap="round" strokeWidth="3" />
        <circle cx="42" cy="35" r="3" fill="#f4b83f" />
      </svg>
    );
  }
  if (name === "Lunar") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <path d="M31 5c-7 4-11 12-10 20 1 9 8 16 17 18-4 2-9 3-14 2C13 43 5 34 5 23 5 12 13 4 24 3c3 0 5 1 7 2Z" fill="#7667d8" />
        <path d="M37 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#f5c94b" />
      </svg>
    );
  }
  if (name === "Pet") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <ellipse cx="13" cy="16" rx="5" ry="7" fill="#ef6d95" />
        <ellipse cx="25" cy="11" rx="5" ry="7" fill="#ef6d95" />
        <ellipse cx="36" cy="17" rx="5" ry="7" fill="#ef6d95" />
        <ellipse cx="38" cy="29" rx="5" ry="7" fill="#ef6d95" />
        <path d="M24 20c-8 0-14 8-14 14 0 7 8 7 14 4 6 3 14 3 14-4 0-6-6-14-14-14Z" fill="#ef8a65" />
      </svg>
    );
  }
  if (name === "Tree") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <path d="M24 6 12 20h7L8 33h32l-11-13h7L24 6Z" fill="#58a96e" />
        <path d="M21 31h6l3 12H18l3-12Z" fill="#9a7049" />
        <circle cx="24" cy="20" r="3" fill="#82c987" />
      </svg>
    );
  }
  if (name === "Tire") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="19" fill="#3f4c63" />
        <circle cx="24" cy="24" r="10" fill="#edf1f5" />
        <circle cx="24" cy="24" r="5" fill="#73839a" />
        <path d="M24 5v8M24 35v8M5 24h8M35 24h8M10.6 10.6l5.7 5.7M31.7 31.7l5.7 5.7M37.4 10.6l-5.7 5.7M16.3 31.7l-5.7 5.7" stroke="#8f9bb0" strokeLinecap="round" strokeWidth="2" />
      </svg>
    );
  }
  if (name === "Korean") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="#f7f7f7" stroke="#4c5a78" strokeWidth="2" />
        <path d="M24 4a20 20 0 0 1 0 40 10 10 0 0 1 0-20 10 10 0 0 0 0-20Z" fill="#ed4e7a" />
        <path d="M24 4a20 20 0 0 0 0 40 10 10 0 0 0 0-20 10 10 0 0 1 0-20Z" fill="#4e73d8" />
        <circle cx="24" cy="14" r="4" fill="#4e73d8" />
        <circle cx="24" cy="34" r="4" fill="#ed4e7a" />
      </svg>
    );
  }
  if (name === "Chronological") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="19" fill="#e9f4ef" stroke="#4d9f86" strokeWidth="3" />
        <path d="M24 12v13l9 5" fill="none" stroke="#4d9f86" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </svg>
    );
  }
  if (name === "Age Difference") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48">
        <circle cx="15" cy="15" r="7" fill="#ed6d83" />
        <circle cx="34" cy="15" r="7" fill="#4b69bd" />
        <path d="M4 40c0-9 5-14 11-14s11 5 11 14H4ZM22 40c0-9 5-14 12-14s10 5 10 14H22Z" fill="#5b82c6" />
      </svg>
    );
  }
  return null;
}

function formatCalendarDate(date: CalendarDate | null): string {
  if (!date) return "Complete date required";

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return `${date.day} ${monthNames[date.month - 1]} ${date.year}`;
}

function AgeBreakdownCards({ result }: { result: AgeBreakdown | null }) {
  return (
    <div className="result-cards">
      <div className="result-card result-years">
        <strong>{result?.years ?? "—"}</strong>
        <span>Years</span>
      </div>
      <div className="result-card result-months">
        <strong>{result?.months ?? "—"}</strong>
        <span>Months</span>
      </div>
      <div className="result-card result-days">
        <strong>{result?.days ?? "—"}</strong>
        <span>Days</span>
      </div>
    </div>
  );
}

function ResultCards({
  result,
  error,
  isResultView,
}: {
  result: ChronologicalDetails | null;
  error: string;
  isResultView: boolean;
}) {
  if (isResultView) {
    if (!result) {
      return (
        <p className="result-unavailable" role="status">
          {error || "Enter a valid date of birth to calculate your exact age."}
        </p>
      );
    }

    const age = result.age;
    const weeksLabel =
      result.remainingWeekDays === 0
        ? `${result.totalWeeks.toLocaleString()} weeks`
        : `${result.totalWeeks.toLocaleString()} weeks and ${result.remainingWeekDays} ${result.remainingWeekDays === 1 ? "day" : "days"}`;
    const resultLine = `You are ${formatAgePart(age.years, "year")}, ${formatAgePart(
      age.months,
      "month",
    )}, and ${formatAgePart(age.days, "day")} old.`;

    return (
      <div aria-live="polite" className="calculator-result age-result-view">
        <h3 className="age-results-heading">
          Result — Both Views Shown Separately
        </h3>
        <section
          aria-labelledby="combined-age-result-title"
          className="age-result-option"
        >
          <h4 id="combined-age-result-title">
            Combined Result
          </h4>
          <AgeBreakdownCards result={age} />
          <p className="age-result-line">
            <strong>Result:</strong> {resultLine}
          </p>
          <p className="total-days">
            Next birthday: {formatCalendarDate(result.nextBirthday)} (
            {result.daysUntilNextBirthday.toLocaleString()}{" "}
            {result.daysUntilNextBirthday === 1 ? "day" : "days"} to go)
          </p>
          <p className="total-weeks">
            Born on a {result.dayOfWeekBorn}
          </p>
        </section>
        <section
          aria-labelledby="separate-age-result-title"
          className="age-result-option"
        >
          <h4 id="separate-age-result-title">
            Your Age in Every Unit
          </h4>
          <dl className="separate-age-results age-unit-results">
            <div>
              <dt>Total months</dt>
              <dd>{result.totalMonths.toLocaleString()} months</dd>
            </div>
            <div>
              <dt>Total weeks</dt>
              <dd>{weeksLabel}</dd>
            </div>
            <div>
              <dt>Total days</dt>
              <dd>{age.totalDays.toLocaleString()} days</dd>
            </div>
            <div>
              <dt>Total hours</dt>
              <dd>{result.totalHours.toLocaleString()} hours</dd>
            </div>
            <div>
              <dt>Total minutes</dt>
              <dd>{result.totalMinutes.toLocaleString()} minutes</dd>
            </div>
            <div>
              <dt>Total seconds</dt>
              <dd>{result.totalSeconds.toLocaleString()} seconds</dd>
            </div>
          </dl>
          <p className="age-result-line">
            Hours, minutes and seconds are counted from whole calendar days
            (date-only basis), not from a time of birth.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div aria-live="polite" className="result-area">
      <p className="result-kicker">Your age is</p>
      <AgeBreakdownCards result={result?.age ?? null} />
      {result && (
        <p className="total-days">
          <span aria-hidden="true">✦</span>{" "}
          {result.age.totalDays.toLocaleString()} total days
        </p>
      )}
    </div>
  );
}

function CalculatorDevice({
  ageAtDate,
  birthDate,
  error,
  isResultView,
  onAgeAtDateChange,
  onBack,
  onCalculate,
  onDateChange,
  onSubmit,
  result,
}: {
  ageAtDate: DateInputValues;
  birthDate: DateInputValues;
  error: string;
  isResultView: boolean;
  onAgeAtDateChange: (field: keyof DateInputValues, nextValue: string) => void;
  onBack?: () => void;
  onCalculate?: () => void;
  onDateChange: (field: keyof DateInputValues, nextValue: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  result: ChronologicalDetails | null;
}) {
  const [copyFeedback, setCopyFeedback] = useState("");
  const parsedBirthDate = dateFromInputValues(birthDate);
  const parsedAgeAtDate = dateFromInputValues(ageAtDate);
  const resultSentence =
    result
      ? `Born ${formatCalendarDate(parsedBirthDate)} (${result.dayOfWeekBorn}); age at ${formatCalendarDate(parsedAgeAtDate)}: ${formatAgePart(result.age.years, "year")}, ${formatAgePart(result.age.months, "month")}, and ${formatAgePart(result.age.days, "day")}; ${result.totalMonths.toLocaleString()} total months; ${result.totalWeeks.toLocaleString()} weeks and ${result.remainingWeekDays} ${result.remainingWeekDays === 1 ? "day" : "days"}; ${result.age.totalDays.toLocaleString()} total days; ${result.totalHours.toLocaleString()} hours; ${result.totalMinutes.toLocaleString()} minutes; ${result.totalSeconds.toLocaleString()} seconds (date-only basis); next birthday ${formatCalendarDate(result.nextBirthday)} in ${result.daysUntilNextBirthday.toLocaleString()} ${result.daysUntilNextBirthday === 1 ? "day" : "days"}.`
      : "";

  async function copyResult() {
    if (!resultSentence) return;
    try {
      await navigator.clipboard.writeText(resultSentence);
      setCopyFeedback("Copied!");
    } catch {
      setCopyFeedback("Copy failed — please copy the result manually.");
    }
    window.setTimeout(() => setCopyFeedback(""), 2500);
  }

  async function shareResult() {
    if (!resultSentence) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My age result", text: resultSentence });
        return;
      } catch {
        return;
      }
    }
    await navigator.clipboard.writeText(resultSentence);
  }

  return (
    <CalculatorFrame
      eyebrow={
        isResultView
          ? "CALCULATE YOUR EXACT AGE"
          : "A LITTLE CLARITY, BY THE NUMBERS"
      }
      onSubmit={onSubmit}
      overline={
        isResultView
          ? "Your date of birth, clearly calculated"
          : "Start with your birthday"
      }
      title={
        isResultView ? "Online Age Calculator" : "Enter Your Date of Birth"
      }
      illustrationAlt="A cheerful illustrated girl holding a birthday cake"
      illustrationSrc="/age-girl-cake.svg"
      description={
        isResultView
          ? "Enter your date of birth, keep or change the age-at date, and see your exact age in every unit."
          : undefined
      }
    >
      <CalendarDateInputs
        label={isResultView ? "Enter Your Date of Birth" : "Your date of birth"}
        onChange={onDateChange}
        value={birthDate}
      />

      {isResultView && (
        <CalendarDateInputs
          label="Age at date"
          onChange={onAgeAtDateChange}
          value={ageAtDate}
        />
      )}

      {error && !isResultView && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}

      {!result && !error && (
        <p className="date-hint">
          Use the date shown on your birth certificate. Age at date defaults
          to today and can be changed in the result.
        </p>
      )}

      <button
        className="calculate-button"
        onClick={onCalculate}
        type={onCalculate ? "button" : "submit"}
      >
        Calculate Age
        <span aria-hidden="true">↗</span>
      </button>
      <ResultCards error={error} isResultView={isResultView} result={result} />
      {isResultView ? (
        <>
          <div aria-label="Calculation details" className="age-result-details">
            <div>
              <span>Date of Birth</span>
              <strong>{formatCalendarDate(parsedBirthDate)}</strong>
            </div>
            <div>
              <span>Age at Date</span>
              <strong>{formatCalendarDate(parsedAgeAtDate)}</strong>
            </div>
            <div>
              <span>Next Birthday</span>
              <strong>
                {result
                  ? formatCalendarDate(result.nextBirthday)
                  : "Awaiting a valid date"}
              </strong>
            </div>
          </div>
          {result && (
            <div className="age-result-actions" aria-label="Result actions">
              <button type="button" onClick={copyResult}>Copy result</button>
              <button type="button" onClick={shareResult}>Share result</button>
              {copyFeedback && (
                <span aria-live="polite" className="copy-feedback" role="status">
                  {copyFeedback}
                </span>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="device-note">
          <span aria-hidden="true">◈</span> Your result updates instantly when you edit a date.
        </p>
      )}
      {isResultView && onBack && (
        <button
          className="back-to-tools result-back-button"
          onClick={onBack}
          type="button"
        >
          ← Back to the main calculator
        </button>
      )}
    </CalculatorFrame>
  );
}

export function AgeCalculatorExperience() {
  const [birthDate, setBirthDate] = useState<DateInputValues>(emptyDate);
  const localToday = useLocalCalendarDate();
  const [ageAtOverride, setAgeAtOverride] =
    useState<DateInputValues | null>(null);
  const ageAtDate =
    ageAtOverride ??
    (localToday ? dateInputValuesFromDate(localToday) : emptyDate);
  const [result, setResult] = useState<ChronologicalDetails | null>(null);
  const [error, setError] = useState("");
  const [isResultView, setIsResultView] = useState(false);

  function recalculate(
    nextBirthDate: DateInputValues,
    nextAgeAtDate: DateInputValues,
  ) {
    const parsedBirthDate = dateFromInputValues(nextBirthDate);
    if (!parsedBirthDate) {
      setResult(null);
      setError("Enter your complete date of birth to update the result.");
      return;
    }

    const parsedAgeAtDate = dateFromInputValues(nextAgeAtDate);
    if (!parsedAgeAtDate) {
      setResult(null);
      setError("Enter the complete age-at date to update the result.");
      return;
    }

    try {
      setResult(
        calculateChronologicalDetails(parsedBirthDate, parsedAgeAtDate),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(getErrorMessage(caughtError));
    }
  }

  function updateBirthDate(field: keyof DateInputValues, nextValue: string) {
    const nextDate = { ...birthDate, [field]: nextValue };
    setBirthDate(nextDate);

    if (isResultView) {
      recalculate(nextDate, ageAtDate);
    } else {
      setError("");
    }
  }

  function updateAgeAtDate(field: keyof DateInputValues, nextValue: string) {
    const nextDate = { ...ageAtDate, [field]: nextValue };
    setAgeAtOverride(nextDate);
    recalculate(birthDate, nextDate);
  }

  function handleCalculate() {
    const parsed: CalendarDate | null = dateFromInputValues(birthDate);

    if (!parsed) {
      setError("Please enter your day, month, and year of birth.");
      setResult(null);
      setIsResultView(true);
      return;
    }

    recalculate(birthDate, ageAtDate);
    setIsResultView(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleCalculate();
  }

  return (
    <div className={`tool-experience${isResultView ? " result-mode" : ""}`}>
      {isResultView && (
        <div aria-hidden="true" className="result-decorations">
          <span className="result-decoration-cake">🎂</span>
          <span className="result-decoration-balloons">🎈🎈</span>
          <span className="result-decoration-calendar">🗓️</span>
          <span className="result-decoration-confetti">✦ ✧ ✦</span>
        </div>
      )}
      {isResultView ? (
        <div
          aria-label="Age calculation result"
          className="single-calculator-view"
          role="dialog"
        >
          <CalculatorDevice
            ageAtDate={ageAtDate}
            birthDate={birthDate}
            error={error}
            isResultView
            onBack={() => {
              setIsResultView(false);
              setError("");
            }}
            onAgeAtDateChange={updateAgeAtDate}
            onCalculate={handleCalculate}
            onDateChange={updateBirthDate}
            onSubmit={handleSubmit}
            result={result}
          />
        </div>
      ) : (
        <div className="tool-orbit" id="tools">
          {calculatorTools.map((tool, index) => {
            const labelLineOne =
              tool.name === "Age Difference"
                ? "Age Difference"
                : `${tool.name} Age`;
            const labelLineTwo = "Calculator";
            const ariaLabel =
              tool.name === "Age Difference"
                ? "Age Difference Calculator"
                : `${tool.name} Age Calculator`;

            return (
              <Link
                aria-label={ariaLabel}
                className={`tool-device tool-position-${index + 1} ${tool.color}`}
                href={tool.href}
                key={tool.name}
              >
                <span aria-hidden="true" className="tool-device-camera" />
                {tool.name === "Baby" ? (
                  <Image
                    alt="A smiling baby"
                    className="tool-device-image"
                    height={100}
                    src="/age-photos/child-06.jpg"
                    width={130}
                  />
                ) : (
                  <span aria-hidden="true" className="tool-icon tool-icon-original">
                    <ToolIcon name={tool.name} />
                  </span>
                )}
                <span className="tool-name">
                  <span>{labelLineOne}</span>
                  <span>{labelLineTwo}</span>
                </span>
                {tool.name === "Baby" && (
                  <span className="tool-popularity-tag">Most Popular</span>
                )}
                <span aria-hidden="true" className="tool-open">
                  ↗
                </span>
              </Link>
            );
          })}
          <CalculatorDevice
            ageAtDate={ageAtDate}
            birthDate={birthDate}
            error={error}
            isResultView={false}
            onAgeAtDateChange={updateAgeAtDate}
            onCalculate={handleCalculate}
            onDateChange={updateBirthDate}
            onSubmit={handleSubmit}
            result={result}
          />
        </div>
      )}
    </div>
  );
}
