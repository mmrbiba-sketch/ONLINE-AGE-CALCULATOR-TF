"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  calculateAge,
  getLocalToday,
  type AgeBreakdown,
  type CalendarDate,
} from "@/lib/age";
import { calculatorTools } from "@/lib/tools";
import { CalculatorFrame } from "./calculator-frame";
import {
  CalendarDateInputs,
  dateFromInputValues,
  type DateInputValues,
} from "./calendar-date-inputs";

const emptyDate: DateInputValues = { day: "", month: "", year: "" };

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please check the date and try again.";
}

function formatAgePart(value: number, unit: "year" | "month" | "day"): string {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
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
  result: AgeBreakdown | null;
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

    const resultLine = `You are ${formatAgePart(result.years, "year")}, ${formatAgePart(
      result.months,
      "month",
    )}, and ${formatAgePart(result.days, "day")} old.`;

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
            OPTION 1 — Combined Result Cards
          </h4>
          <AgeBreakdownCards result={result} />
          <p className="age-result-line">
            <strong>Result:</strong> {resultLine}
          </p>
        </section>
        <section
          aria-labelledby="separate-age-result-title"
          className="age-result-option"
        >
          <h4 id="separate-age-result-title">
            OPTION 2 — Separate Result View
          </h4>
          <dl className="separate-age-results">
            <div>
              <dt>Years</dt>
              <dd>{formatAgePart(result.years, "year")} old</dd>
            </div>
            <div>
              <dt>Months</dt>
              <dd>{formatAgePart(result.months, "month")} old</dd>
            </div>
            <div>
              <dt>Days</dt>
              <dd>{formatAgePart(result.days, "day")} old</dd>
            </div>
          </dl>
          <p className="age-result-line">
            <strong>Result:</strong> {resultLine}
          </p>
        </section>
      </div>
    );
  }

  return (
    <div aria-live="polite" className="result-area">
      <p className="result-kicker">Your age is</p>
      <AgeBreakdownCards result={result} />
      {result && (
        <p className="total-days">
          <span aria-hidden="true">✦</span>{" "}
          {result.totalDays.toLocaleString()} total days
        </p>
      )}
    </div>
  );
}

function CalculatorDevice({
  birthDate,
  error,
  isResultView,
  onBack,
  onCalculate,
  onDateChange,
  onSubmit,
  result,
}: {
  birthDate: DateInputValues;
  error: string;
  isResultView: boolean;
  onBack?: () => void;
  onCalculate?: () => void;
  onDateChange: (field: keyof DateInputValues, nextValue: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  result: AgeBreakdown | null;
}) {
  const parsedBirthDate = dateFromInputValues(birthDate);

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
          ? "Enter your date of birth and calculate your exact age in years, months, and days."
          : undefined
      }
    >
      <CalendarDateInputs
        label={isResultView ? "Enter Your Date of Birth" : "Your date of birth"}
        onChange={onDateChange}
        value={birthDate}
      />

      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}

      {!result && !error && (
        <p className="date-hint">Use the date shown on your birth certificate.</p>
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
        <div aria-label="Calculation details" className="age-result-details">
          <div>
            <span>Date of Birth</span>
            <strong>{formatCalendarDate(parsedBirthDate)}</strong>
          </div>
          <div>
            <span>Today&apos;s Date</span>
            <strong>{formatCalendarDate(getLocalToday())}</strong>
          </div>
          <div>
            <span>Exact Age</span>
            <strong>{result ? "Calculated Instantly" : "Awaiting a valid date"}</strong>
          </div>
        </div>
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
  const [result, setResult] = useState<AgeBreakdown | null>(null);
  const [error, setError] = useState("");
  const [isResultView, setIsResultView] = useState(false);

  function updateBirthDate(field: keyof DateInputValues, nextValue: string) {
    const nextDate = { ...birthDate, [field]: nextValue };
    setBirthDate(nextDate);

    if (isResultView) {
      const parsed = dateFromInputValues(nextDate);
      if (!parsed) {
        setResult(null);
        setError("Enter your complete date of birth to update the result.");
        return;
      }

      try {
        setResult(calculateAge(parsed, getLocalToday()));
        setError("");
      } catch (caughtError) {
        setResult(null);
        setError(getErrorMessage(caughtError));
      }
    } else {
      setError("");
    }
  }

  function handleCalculate() {
    const parsed: CalendarDate | null = dateFromInputValues(birthDate);

    if (!parsed) {
      setError("Please enter your day, month, and year of birth.");
      setResult(null);
      setIsResultView(true);
      return;
    }

    try {
      setResult(calculateAge(parsed, getLocalToday()));
      setError("");
      setIsResultView(true);
    } catch (caughtError) {
      setResult(null);
      setError(getErrorMessage(caughtError));
      setIsResultView(true);
    }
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
            birthDate={birthDate}
            error={error}
            isResultView
            onBack={() => {
              setIsResultView(false);
              setError("");
            }}
            onCalculate={handleCalculate}
            onDateChange={updateBirthDate}
            onSubmit={handleSubmit}
            result={result}
          />
        </div>
      ) : (
        <div className="tool-orbit" id="tools">
          {calculatorTools.map((tool, index) => {
            const label =
              tool.name === "Age Difference"
                ? "Age Difference Calculator"
                : `${tool.name} Age Calculator`;

            return (
              <Link
                aria-label={label}
                className={`tool-device tool-position-${index + 1} ${tool.color}`}
                href={tool.href}
                key={tool.name}
              >
                <span aria-hidden="true" className="tool-device-camera" />
                {tool.name === "Baby" ? (
                  <Image
                    alt=""
                    className="tool-device-image"
                    height={100}
                    src="/age-photos/child-06.jpg"
                    width={130}
                  />
                ) : (
                  <span aria-hidden="true" className="tool-icon">
                    {tool.icon}
                  </span>
                )}
                <span className="tool-name">{label}</span>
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
            birthDate={birthDate}
            error={error}
            isResultView={false}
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
