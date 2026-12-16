"use client";

import { useState, type FormEvent } from "react";
import {
  calculateAgeDifference,
  getLocalToday,
  type AgeDifferenceResult,
  type CalendarDate,
} from "@/lib/age";
import { CalculatorFrame } from "./calculator-frame";
import {
  CalendarDateInputs,
  dateFromInputValues,
  formatCalendarDate,
  type DateInputValues,
} from "./calendar-date-inputs";

const emptyDate: DateInputValues = { day: "", month: "", year: "" };

function friendlyError(error: unknown): string {
  return error instanceof Error ? error.message : "Please check both entered dates.";
}

function AgeDifferenceResultView({
  firstDate,
  secondDate,
  result,
}: {
  firstDate: CalendarDate;
  secondDate: CalendarDate;
  result: AgeDifferenceResult;
}) {
  const olderLabel =
    result.olderPerson === "same"
      ? "Both people have the same birth date."
      : `Person ${result.olderPerson} is older.`;

  return (
    <div aria-live="polite" className="calculator-result">
      <p className="age-comparison-callout">{olderLabel}</p>
      <p className="result-kicker">Age difference</p>
      <div className="result-cards">
        <div className="result-card result-years">
          <strong>{result.duration.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.duration.months}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.duration.days}</strong>
          <span>Days</span>
        </div>
      </div>
      <p className="total-days">
        {result.duration.totalDays.toLocaleString()} days apart
      </p>
      <p className="inputs-used">
        Person A: {formatCalendarDate(firstDate)} · Person B:{" "}
        {formatCalendarDate(secondDate)}
      </p>
    </div>
  );
}

export function AgeDifferenceCalculator() {
  const [firstFields, setFirstFields] = useState<DateInputValues>(emptyDate);
  const [secondFields, setSecondFields] = useState<DateInputValues>(emptyDate);
  const [result, setResult] = useState<AgeDifferenceResult | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);
  const firstDate = dateFromInputValues(firstFields);
  const secondDate = dateFromInputValues(secondFields);

  function refresh(nextFirst: DateInputValues, nextSecond: DateInputValues) {
    const parsedFirst = dateFromInputValues(nextFirst);
    const parsedSecond = dateFromInputValues(nextSecond);
    if (!parsedFirst || !parsedSecond) {
      setResult(null);
      setError("Enter both complete birth dates to update the result.");
      return;
    }

    try {
      setResult(
        calculateAgeDifference(parsedFirst, parsedSecond, getLocalToday()),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateFirst(field: keyof DateInputValues, value: string) {
    const nextFields = { ...firstFields, [field]: value };
    setFirstFields(nextFields);
    if (hasCalculated) {
      refresh(nextFields, secondFields);
    }
  }

  function updateSecond(field: keyof DateInputValues, value: string) {
    const nextFields = { ...secondFields, [field]: value };
    setSecondFields(nextFields);
    if (hasCalculated) {
      refresh(firstFields, nextFields);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!firstDate || !secondDate) {
      setError("Please enter both people’s day, month, and year of birth.");
      return;
    }
    refresh(firstFields, secondFields);
    setHasCalculated(true);
  }

  return (
    <CalculatorFrame
      eyebrow="COMPARE TWO BIRTH DATES"
      onSubmit={handleSubmit}
      overline="Enter both calendar dates"
      title="Find the age difference"
    >
      <CalendarDateInputs
        label="Person A birth date"
        onChange={updateFirst}
        value={firstFields}
      />
      <CalendarDateInputs
        label="Person B birth date"
        onChange={updateSecond}
        value={secondFields}
      />
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && firstDate && secondDate ? (
        <AgeDifferenceResultView
          firstDate={firstDate}
          result={result}
          secondDate={secondDate}
        />
      ) : (
        <p className="date-hint">
          The earlier birth date is older. Results are always shown as a
          non-negative difference.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Age Difference <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
