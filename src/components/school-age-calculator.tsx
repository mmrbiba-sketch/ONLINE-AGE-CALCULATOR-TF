"use client";

import { useState, type FormEvent } from "react";
import {
  calculateSchoolAge,
  type CalendarDate,
  type SchoolAgeDetails,
} from "@/lib/age";
import { CalculatorFrame } from "./calculator-frame";
import {
  CalendarDateInputs,
  dateFromInputValues,
  formatCalendarDate,
  type DateInputValues,
} from "./calendar-date-inputs";
import { useLocalCalendarDate } from "./use-local-calendar-date";

const emptyDate: DateInputValues = { day: "", month: "", year: "" };

function friendlyError(error: unknown): string {
  return error instanceof Error ? error.message : "Please check the entered dates.";
}

function SchoolAgeResult({
  birthDate,
  cutoffDate,
  result,
}: {
  birthDate: CalendarDate;
  cutoffDate: CalendarDate;
  result: SchoolAgeDetails;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Exact age on {formatCalendarDate(cutoffDate)}</p>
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
      <div
        className={`eligibility-result ${
          result.minimumAgeMet ? "eligible" : "not-eligible"
        }`}
      >
        <span>
          Minimum age selected: {result.minimumAge}{" "}
          {result.minimumAge === 1 ? "year" : "years"}
        </span>
        <strong>
          {result.minimumAgeMet ? "Minimum age met" : "Minimum age not met"}
        </strong>
      </div>
      <p className="inputs-used">
        Birth date: {formatCalendarDate(birthDate)} · Cutoff date:{" "}
        {formatCalendarDate(cutoffDate)}
      </p>
    </div>
  );
}

export function SchoolOnline Age Calculatorulator() {
  const localToday = useLocalCalendarDate();
  const [birthFields, setBirthFields] = useState<DateInputValues>(emptyDate);
  const [cutoffOverride, setCutoffOverride] = useState<DateInputValues | null>(
    null,
  );
  const [minimumAge, setMinimumAge] = useState("5");
  const [result, setResult] = useState<SchoolAgeDetails | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);

  const cutoffFields = cutoffOverride ?? {
    day: "1",
    month: "9",
    year: localToday ? String(localToday.year) : "",
  };

  function refresh(
    nextBirth: DateInputValues,
    nextCutoff: DateInputValues,
    nextMinimumAge: string,
  ) {
    const birthDate = dateFromInputValues(nextBirth);
    const cutoffDate = dateFromInputValues(nextCutoff);
    if (!birthDate || !cutoffDate) {
      setResult(null);
      setError("Enter complete birth and cutoff dates to update the result.");
      return;
    }

    try {
      setResult(
        calculateSchoolAge(birthDate, cutoffDate, Number(nextMinimumAge)),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateBirth(field: keyof DateInputValues, value: string) {
    const nextFields = { ...birthFields, [field]: value };
    setBirthFields(nextFields);
    if (hasCalculated) {
      refresh(nextFields, cutoffFields, minimumAge);
    }
  }

  function updateCutoff(field: keyof DateInputValues, value: string) {
    const nextFields = { ...cutoffFields, [field]: value };
    setCutoffOverride(nextFields);
    if (hasCalculated) {
      refresh(birthFields, nextFields, minimumAge);
    }
  }

  function handleMinimumAgeChange(value: string) {
    setMinimumAge(value);
    if (hasCalculated) {
      refresh(birthFields, cutoffFields, value);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dateFromInputValues(birthFields) || !dateFromInputValues(cutoffFields)) {
      setError("Please enter complete birth and cutoff dates.");
      return;
    }
    refresh(birthFields, cutoffFields, minimumAge);
    setHasCalculated(true);
  }

  const birthDate = dateFromInputValues(birthFields);
  const cutoffDate = dateFromInputValues(cutoffFields);

  return (
    <CalculatorFrame
      eyebrow="CHECK AGE ON YOUR SELECTED DATE"
      onSubmit={handleSubmit}
      overline="The cutoff is editable"
      title="Check school age eligibility"
    >
      <CalendarDateInputs
        label="Birth date"
        onChange={updateBirth}
        value={birthFields}
      />
      <CalendarDateInputs
        label="Cutoff date (default 1 September)"
        onChange={updateCutoff}
        value={cutoffFields}
      />
      <label className="minimum-age-field">
        <span>Minimum age in whole years</span>
        <select
          onChange={(event) => handleMinimumAgeChange(event.target.value)}
          value={minimumAge}
        >
          {Array.from({ length: 19 }, (_, age) => age).map((age) => (
            <option key={age} value={age}>
              {age === 1 ? "1 year" : `${age} years`}
            </option>
          ))}
        </select>
      </label>
      <p className="cutoff-note">
        Cutoff rules vary by country, state, district, and school. Confirm the
        applicable date locally; this default is not a universal rule.
      </p>
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && birthDate && cutoffDate ? (
        <SchoolAgeResult
          birthDate={birthDate}
          cutoffDate={cutoffDate}
          result={result}
        />
      ) : (
        <p className="date-hint">
          The result reports age and the selected minimum-age comparison only; it
          does not determine grade placement.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Check School Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
