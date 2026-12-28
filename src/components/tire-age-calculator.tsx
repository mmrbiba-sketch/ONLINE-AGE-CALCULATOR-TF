"use client";

import { useState, type FormEvent } from "react";
import {
  calculateTireAge,
  getLocalToday,
  type CalendarDate,
  type TireAgeDetails,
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
  return error instanceof Error ? error.message : "Please check the DOT code and dates.";
}

function TireAgeResult({
  result,
  ageOnDate,
}: {
  result: TireAgeDetails;
  ageOnDate: CalendarDate;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">
        Tire age from DOT week {String(result.week).padStart(2, "0")} of {result.year}
      </p>
      <div className="result-cards two-result-cards">
        <div className="result-card result-years">
          <strong>{result.age.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.age.months}</strong>
          <span>Months</span>
        </div>
      </div>
      <p className="total-days">
        {result.age.days} additional days in the exact calendar interval
      </p>
      <div className="tire-week-note">
        {result.usesExactManufactureDate ? (
          <p>Age is calculated from the exact manufacture date you entered.</p>
        ) : (
          <p>
            Week-only age uses Monday, {formatCalendarDate(result.weekStart)}, as
            the calculation anchor. The DOT code identifies a week, not a specific
            production day.
          </p>
        )}
      </div>
      <p className="inputs-used">
        DOT code: {result.dotCode} · Age on: {formatCalendarDate(ageOnDate)} ·
        Manufacture date:{" "}
        {result.usesExactManufactureDate
          ? formatCalendarDate(result.manufactureDate)
          : `not provided; week-start ${formatCalendarDate(result.weekStart)} used`}
      </p>
    </div>
  );
}

export function TireOnline Age Calculatorulator() {
  const localToday = useLocalCalendarDate();
  const [dotCode, setDotCode] = useState("");
  const [ageOnOverride, setAgeOnOverride] = useState<DateInputValues | null>(null);
  const [manufactureFields, setManufactureFields] =
    useState<DateInputValues>(emptyDate);
  const [result, setResult] = useState<TireAgeDetails | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);
  const ageOnFields = ageOnOverride ?? (
    localToday
      ? {
          day: String(localToday.day),
          month: String(localToday.month),
          year: String(localToday.year),
        }
      : emptyDate
  );

  function refresh(
    nextCode: string,
    nextAgeOn: DateInputValues,
    nextManufacture: DateInputValues,
  ) {
    const ageOnDate = dateFromInputValues(nextAgeOn);
    const hasManufactureInput = Boolean(
      nextManufacture.day || nextManufacture.month || nextManufacture.year,
    );
    const manufactureDate = dateFromInputValues(nextManufacture);

    if (!nextCode.trim() || !ageOnDate) {
      setResult(null);
      setError("Enter a four-digit DOT code and a complete age-on date.");
      return;
    }
    if (hasManufactureInput && !manufactureDate) {
      setResult(null);
      setError("Complete the optional manufacture date or clear all its fields.");
      return;
    }

    try {
      setResult(
        calculateTireAge(
          nextCode,
          ageOnDate,
          manufactureDate ?? undefined,
          getLocalToday(),
        ),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateCode(value: string) {
    const nextCode = value.replace(/\D/g, "").slice(0, 4);
    setDotCode(nextCode);
    if (hasCalculated) {
      refresh(nextCode, ageOnFields, manufactureFields);
    }
  }

  function updateAgeOn(field: keyof DateInputValues, value: string) {
    const nextFields = { ...ageOnFields, [field]: value };
    setAgeOnOverride(nextFields);
    if (hasCalculated) {
      refresh(dotCode, nextFields, manufactureFields);
    }
  }

  function updateManufacture(field: keyof DateInputValues, value: string) {
    const nextFields = { ...manufactureFields, [field]: value };
    setManufactureFields(nextFields);
    if (hasCalculated) {
      refresh(dotCode, ageOnFields, nextFields);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    refresh(dotCode, ageOnFields, manufactureFields);
    setHasCalculated(true);
  }

  const ageOnDate = dateFromInputValues(ageOnFields);

  return (
    <CalculatorFrame
      eyebrow="READ THE FOUR-DIGIT DOT DATE CODE"
      onSubmit={handleSubmit}
      overline="Use the week code or add a known date"
      title="Calculate tire age"
    >
      <label className="dot-input-field">
        <span>DOT date code · last four digits</span>
        <input
          aria-label="DOT date code"
          autoComplete="off"
          inputMode="numeric"
          maxLength={4}
          onChange={(event) => updateCode(event.target.value)}
          placeholder="2319"
          type="text"
          value={dotCode}
        />
      </label>
      <CalendarDateInputs
        label="Age on"
        onChange={updateAgeOn}
        value={ageOnFields}
      />
      <CalendarDateInputs
        label="Manufacture date (optional)"
        onChange={updateManufacture}
        value={manufactureFields}
      />
      <p className="cutoff-note">
        For code 2319, the first two digits mean week 23 and the last two mean
        2019. Without an exact date, the result anchors the coded week to its
        Monday.
      </p>
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && ageOnDate ? (
        <TireAgeResult ageOnDate={ageOnDate} result={result} />
      ) : (
        <p className="date-hint">
          This is general date information only. Check the vehicle or tire
          manufacturer&apos;s guidance for tire-specific recommendations.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Tire Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
