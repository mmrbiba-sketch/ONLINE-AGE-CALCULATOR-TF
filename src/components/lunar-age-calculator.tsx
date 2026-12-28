"use client";

import { useState, type FormEvent } from "react";
import {
  calculateLunarAge,
  getLocalToday,
  type CalendarDate,
  type LunarAgeDetails,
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

function LunarAgeResult({
  result,
  birthDate,
  ageOnDate,
}: {
  result: LunarAgeDetails;
  birthDate: CalendarDate;
  ageOnDate: CalendarDate;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Exact calendar age</p>
      <div className="result-cards">
        <div className="result-card result-years">
          <strong>{result.calendarAge.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.calendarAge.months}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.calendarAge.days}</strong>
          <span>Days</span>
        </div>
      </div>
      <div className="lunar-result-panels">
        <div className="lunar-result-panel">
          <span>Lunar years (average-based, not a calendar conversion)</span>
          <strong>{result.lunarYears.toFixed(2)}</strong>
        </div>
        <div className="lunar-result-panel moon-count-panel">
          <span>Approximate moons lived (separate estimate)</span>
          <strong>{result.approximateMoonsLived.toFixed(2)}</strong>
        </div>
      </div>
      <p className="total-days">
        Exact calendar days: <strong>{result.totalDays.toLocaleString()}</strong>
      </p>
      <p className="inputs-used">
        Birth date: {formatCalendarDate(birthDate)} · Age on:{" "}
        {formatCalendarDate(ageOnDate)}
      </p>
    </div>
  );
}

export function LunarOnline Age Calculatorulator() {
  const localToday = useLocalCalendarDate();
  const [birthFields, setBirthFields] = useState<DateInputValues>(emptyDate);
  const [ageOnOverride, setAgeOnOverride] = useState<DateInputValues | null>(null);
  const [result, setResult] = useState<LunarAgeDetails | null>(null);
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

  function refresh(nextBirth: DateInputValues, nextAgeOn: DateInputValues) {
    const birthDate = dateFromInputValues(nextBirth);
    const ageOnDate = dateFromInputValues(nextAgeOn);
    if (!birthDate || !ageOnDate) {
      setResult(null);
      setError("Enter complete birth and age-on dates to update the result.");
      return;
    }

    try {
      setResult(calculateLunarAge(birthDate, ageOnDate, getLocalToday()));
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateBirth(field: keyof DateInputValues, value: string) {
    const nextBirth = { ...birthFields, [field]: value };
    setBirthFields(nextBirth);
    if (hasCalculated) {
      refresh(nextBirth, ageOnFields);
    }
  }

  function updateAgeOn(field: keyof DateInputValues, value: string) {
    const nextAgeOn = { ...ageOnFields, [field]: value };
    setAgeOnOverride(nextAgeOn);
    if (hasCalculated) {
      refresh(birthFields, nextAgeOn);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    refresh(birthFields, ageOnFields);
    setHasCalculated(true);
  }

  const birthDate = dateFromInputValues(birthFields);
  const ageOnDate = dateFromInputValues(ageOnFields);

  return (
    <CalculatorFrame
      eyebrow="CALENDAR AGE AND LUNAR ESTIMATES"
      onSubmit={handleSubmit}
      overline="Keep the two lunar measures separate"
      title="Explore lunar age estimates"
    >
      <CalendarDateInputs
        label="Birth date"
        onChange={updateBirth}
        value={birthFields}
      />
      <CalendarDateInputs
        label="Age on"
        onChange={updateAgeOn}
        value={ageOnFields}
      />
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && birthDate && ageOnDate ? (
        <LunarAgeResult
          ageOnDate={ageOnDate}
          birthDate={birthDate}
          result={result}
        />
      ) : (
        <p className="date-hint">
          Lunar years use an average year length. Approximate moons use a separate
          average synodic month; neither is a calendar conversion.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Lunar Measures <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
