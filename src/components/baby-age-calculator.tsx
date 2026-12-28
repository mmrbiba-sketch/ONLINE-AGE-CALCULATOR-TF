"use client";

import { useState, type FormEvent } from "react";
import {
  calculateBabyAge,
  type BabyAgeDetails,
  type CalendarDate,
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

function BabyAgeResult({
  birthDate,
  ageOnDate,
  dueDate,
  result,
}: {
  birthDate: CalendarDate;
  ageOnDate: CalendarDate;
  dueDate: CalendarDate | null;
  result: BabyAgeDetails;
}) {
  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Actual age</p>
      <div className="result-cards">
        <div className="result-card result-months">
          <strong>{result.totalMonths}</strong>
          <span>Months</span>
        </div>
        <div className="result-card result-days">
          <strong>{result.actualAge.days}</strong>
          <span>Days</span>
        </div>
        <div className="result-card result-years">
          <strong>{result.totalWeeks}</strong>
          <span>Weeks</span>
        </div>
      </div>
      <p className="total-days">
        {result.actualAge.totalDays} days = {result.totalWeeks} weeks{" "}
        {result.remainingWeekDays} days
      </p>
      {dueDate && (
        <div className="corrected-age-panel">
          <span>Corrected age</span>
          {result.dueDateNotYetReached ? (
            <strong>Not yet due</strong>
          ) : (
            <strong>
              {result.correctedAge?.years
                ? `${result.correctedAge.years} years, `
                : ""}
              {result.correctedAge?.months} months {result.correctedAge?.days} days
            </strong>
          )}
        </div>
      )}
      <p className="inputs-used">
        Born: {formatCalendarDate(birthDate)} · Age on:{" "}
        {formatCalendarDate(ageOnDate)}
        {dueDate ? ` · Due date: ${formatCalendarDate(dueDate)}` : " · No due date entered"}
      </p>
    </div>
  );
}

export function BabyOnline Age Calculatorulator() {
  const localToday = useLocalCalendarDate();
  const [birthFields, setBirthFields] = useState<DateInputValues>(emptyDate);
  const [ageOnOverride, setAgeOnOverride] = useState<DateInputValues | null>(null);
  const [dueFields, setDueFields] = useState<DateInputValues>(emptyDate);
  const [result, setResult] = useState<BabyAgeDetails | null>(null);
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
    nextBirth: DateInputValues,
    nextAgeOn: DateInputValues,
    nextDue: DateInputValues,
  ) {
    const birthDate = dateFromInputValues(nextBirth);
    const ageOnDate = dateFromInputValues(nextAgeOn);
    const hasAnyDueField = Boolean(nextDue.day || nextDue.month || nextDue.year);
    const dueDate = dateFromInputValues(nextDue);

    if (!birthDate || !ageOnDate) {
      setResult(null);
      setError("Enter complete birth and age-on dates to update the result.");
      return;
    }
    if (hasAnyDueField && !dueDate) {
      setResult(null);
      setError("Complete the optional due date or clear all its fields.");
      return;
    }

    try {
      setResult(calculateBabyAge(birthDate, ageOnDate, dueDate ?? undefined));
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
      refresh(nextFields, ageOnFields, dueFields);
    }
  }

  function updateAgeOn(field: keyof DateInputValues, value: string) {
    const nextFields = { ...ageOnFields, [field]: value };
    setAgeOnOverride(nextFields);
    if (hasCalculated) {
      refresh(birthFields, nextFields, dueFields);
    }
  }

  function updateDue(field: keyof DateInputValues, value: string) {
    const nextFields = { ...dueFields, [field]: value };
    setDueFields(nextFields);
    if (hasCalculated) {
      refresh(birthFields, ageOnFields, nextFields);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dateFromInputValues(birthFields) || !dateFromInputValues(ageOnFields)) {
      setError("Please enter complete birth and age-on dates.");
      return;
    }
    refresh(birthFields, ageOnFields, dueFields);
    setHasCalculated(true);
  }

  const birthDate = dateFromInputValues(birthFields);
  const ageOnDate = dateFromInputValues(ageOnFields);
  const dueDate = dateFromInputValues(dueFields);

  return (
    <CalculatorFrame
      eyebrow="BABY AGE IN CALENDAR UNITS"
      onSubmit={handleSubmit}
      overline="Actual age, with an optional due date"
      title="Track a baby’s age"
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
      <CalendarDateInputs
        label="Due date (optional)"
        onChange={updateDue}
        value={dueFields}
      />
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result && birthDate && ageOnDate ? (
        <BabyAgeResult
          ageOnDate={ageOnDate}
          birthDate={birthDate}
          dueDate={dueDate}
          result={result}
        />
      ) : (
        <p className="date-hint">
          Baby age is shown in months + days and complete weeks + remaining days.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Calculate Baby Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
