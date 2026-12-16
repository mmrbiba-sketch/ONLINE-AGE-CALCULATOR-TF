"use client";

import Link from "next/link";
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

function ResultCards({ result }: { result: AgeBreakdown }) {
  return (
    <div aria-live="polite" className="result-area">
      <p className="result-kicker">Your age is</p>
      <div className="result-cards">
        <div className="result-card result-years">
          <strong>{result.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.months}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.days}</strong>
          <span>Days</span>
        </div>
      </div>
      <p className="total-days">
        <span aria-hidden="true">✦</span> {result.totalDays.toLocaleString()} total days
      </p>
    </div>
  );
}

function CalculatorDevice({
  birthDate,
  error,
  isResultView,
  onDateChange,
  onSubmit,
  result,
}: {
  birthDate: DateInputValues;
  error: string;
  isResultView: boolean;
  onDateChange: (field: keyof DateInputValues, nextValue: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  result: AgeBreakdown | null;
}) {
  return (
    <CalculatorFrame
      eyebrow={
        isResultView
          ? "YOUR PERSONAL AGE REPORT"
          : "A LITTLE CLARITY, BY THE NUMBERS"
      }
      onSubmit={onSubmit}
      overline={isResultView ? "Your result" : "Start with your birthday"}
      title={isResultView ? "Age calculated" : "Enter Your Date of Birth"}
    >
      <CalendarDateInputs
        label="Date of birth"
        onChange={onDateChange}
        value={birthDate}
      />

      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}

      {result ? (
        <ResultCards result={result} />
      ) : (
        <p className="date-hint">Use the date shown on your birth certificate.</p>
      )}

      <button className="calculate-button" type="submit">
        {isResultView ? "Update Age" : "Calculate Age"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="device-note">
        <span aria-hidden="true">◈</span> Your result updates instantly when you edit a date.
      </p>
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed: CalendarDate | null = dateFromInputValues(birthDate);

    if (!parsed) {
      setError("Please enter your day, month, and year of birth.");
      return;
    }

    try {
      setResult(calculateAge(parsed, getLocalToday()));
      setError("");
      setIsResultView(true);
    } catch (caughtError) {
      setResult(null);
      setError(getErrorMessage(caughtError));
    }
  }

  return (
    <div className={`tool-experience${isResultView ? " result-mode" : ""}`}>
      {isResultView ? (
        <div className="single-calculator-view">
          <p className="single-view-label">YOUR AGE, MADE SIMPLE</p>
          <h2>Here&apos;s your age breakdown</h2>
          <p className="single-view-copy">
            Change any date above to see your updated result right away.
          </p>
          <CalculatorDevice
            birthDate={birthDate}
            error={error}
            isResultView
            onDateChange={updateBirthDate}
            onSubmit={handleSubmit}
            result={result}
          />
          <button
            className="back-to-tools"
            onClick={() => setIsResultView(false)}
            type="button"
          >
            ← Back to the online age calculator
          </button>
        </div>
      ) : (
        <div className="tool-orbit" id="tools">
          {calculatorTools.map((tool, index) => (
            <Link
              className={`tool-device tool-position-${index + 1} ${tool.color}`}
              href={tool.href}
              key={tool.name}
            >
              <span aria-hidden="true" className="tool-device-camera" />
              <span aria-hidden="true" className="tool-icon">
                {tool.icon}
              </span>
              <span className="tool-name">{tool.name}</span>
              <span aria-hidden="true" className="tool-open">
                ↗
              </span>
            </Link>
          ))}
          <CalculatorDevice
            birthDate={birthDate}
            error={error}
            isResultView={false}
            onDateChange={updateBirthDate}
            onSubmit={handleSubmit}
            result={result}
          />
        </div>
      )}
    </div>
  );
}
