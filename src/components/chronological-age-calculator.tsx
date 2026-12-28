"use client";

import { useState, type FormEvent } from "react";
import {
  calculateChronologicalDetails,
  getLocalToday,
  type CalendarDate,
  type ChronologicalDetails,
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
  return error instanceof Error ? error.message : "Please check the entered date.";
}

function ChronologicalResult({
  result,
  birthDate,
  ageOnDate,
}: {
  result: ChronologicalDetails;
  birthDate: CalendarDate;
  ageOnDate: CalendarDate;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Chronological age</p>
      <div className="result-cards">
        <div className="result-card result-years">
          <strong>{result.age.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.age.months}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.age.days}</strong>
          <span>Days</span>
        </div>
      </div>
      <div className="extra-result-grid">
        <div>
          <span>Total days lived</span>
          <strong>{result.age.totalDays.toLocaleString()}</strong>
        </div>
        <div>
          <span>Total weeks + days</span>
          <strong>
            {result.totalWeeks} weeks {result.remainingWeekDays} days
          </strong>
        </div>
        <div>
          <span>Next birthday</span>
          <strong>{formatCalendarDate(result.nextBirthday)}</strong>
        </div>
        <div>
          <span>Days until next birthday</span>
          <strong>{result.daysUntilNextBirthday}</strong>
        </div>
        <div>
          <span>Day of week born</span>
          <strong>{result.dayOfWeekBorn}</strong>
        </div>
      </div>
      <p className="inputs-used">
        Date of birth: {formatCalendarDate(birthDate)} · Age on:{" "}
        {formatCalendarDate(ageOnDate)}
      </p>
    </div>
  );
}

export function ChronologicalOnline Age Calculatorulator() {
  const [birthFields, setBirthFields] = useState<DateInputValues>(emptyDate);
  const [result, setResult] = useState<ChronologicalDetails | null>(null);
  const [ageOnDate, setAgeOnDate] = useState<CalendarDate | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);

  function refresh(nextFields: DateInputValues) {
    const birthDate = dateFromInputValues(nextFields);
    if (!birthDate) {
      setResult(null);
      setError("Enter the complete date of birth to update the result.");
      return;
    }

    try {
      const comparisonDate = getLocalToday();
      setResult(calculateChronologicalDetails(birthDate, comparisonDate));
      setAgeOnDate(comparisonDate);
      setError("");
    } catch (caughtError) {
      setResult(null);
      setAgeOnDate(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateBirthDate(field: keyof DateInputValues, value: string) {
    const nextFields = { ...birthFields, [field]: value };
    setBirthFields(nextFields);
    if (hasCalculated) {
      refresh(nextFields);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const birthDate = dateFromInputValues(birthFields);

    if (!birthDate) {
      setError("Please enter your day, month, and year of birth.");
      return;
    }

    refresh(birthFields);
    setHasCalculated(true);
  }

  const parsedBirthDate = dateFromInputValues(birthFields);

  return (
    <CalculatorFrame
      eyebrow="DATE-BASED AGE DETAILS"
      onSubmit={handleSubmit}
      overline="Use your calendar birth date"
      title="Calculate chronological age"
    >
      <CalendarDateInputs
        label="Date of birth"
        onChange={updateBirthDate}
        value={birthFields}
      />
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && parsedBirthDate && ageOnDate ? (
        <ChronologicalResult
          ageOnDate={ageOnDate}
          birthDate={parsedBirthDate}
          result={result}
        />
      ) : (
        <p className="date-hint">
          Uses today&apos;s local calendar date. A February 29 birthday is reached
          on February 28 in non-leap years.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Chronological Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
