"use client";

import { useState, type FormEvent } from "react";
import {
  calculateKoreanAges,
  getLocalToday,
  type CalendarDate,
  type KoreanAgeDetails,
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

function KoreanAgeResult({
  result,
  birthDate,
  ageOnDate,
}: {
  result: KoreanAgeDetails;
  birthDate: CalendarDate;
  ageOnDate: CalendarDate;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">International age (legal / official system)</p>
      <div className="result-cards">
        <div className="result-card result-years">
          <strong>{result.internationalAge.years}</strong>
          <span>Years</span>
        </div>
        <div className="result-card result-months">
          <strong>{result.internationalAge.months}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.internationalAge.days}</strong>
          <span>Days</span>
        </div>
      </div>
      <p className="total-days">
        <span>Traditional Korean counting age (cultural only):</span>{" "}
        <strong>{result.traditionalCountingAge}</strong>
      </p>
      <p className="inputs-used">
        Birth date: {formatCalendarDate(birthDate)} · Age on:{" "}
        {formatCalendarDate(ageOnDate)}
      </p>
    </div>
  );
}

export function KoreanOnline Age Calculatorulator() {
  const localToday = useLocalCalendarDate();
  const [birthFields, setBirthFields] = useState<DateInputValues>(emptyDate);
  const [ageOnOverride, setAgeOnOverride] = useState<DateInputValues | null>(null);
  const [result, setResult] = useState<KoreanAgeDetails | null>(null);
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
      setResult(
        calculateKoreanAges(birthDate, ageOnDate, getLocalToday()),
      );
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
      eyebrow="TWO AGE SYSTEMS, CLEARLY LABELLED"
      onSubmit={handleSubmit}
      overline="Enter birth date and comparison date"
      title="Compare Korean age systems"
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
      <p className="cutoff-note">
        Since 28 June 2023, South Korea&apos;s legal and official age is
        international age. Traditional counting age is cultural only, never legal.
      </p>
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && birthDate && ageOnDate ? (
        <KoreanAgeResult
          ageOnDate={ageOnDate}
          birthDate={birthDate}
          result={result}
        />
      ) : (
        <p className="date-hint">
          International age uses the exact calendar age engine. Traditional
          counting age is current year − birth year + 1.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Both Ages <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
