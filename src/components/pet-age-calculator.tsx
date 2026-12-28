"use client";

import { useState, type FormEvent } from "react";
import {
  calculatePetAgeEstimate,
  type DogSize,
  type PetKind,
  type PetAgeEstimate,
} from "@/lib/pet-tree-estimates";
import { CalculatorFrame } from "./calculator-frame";

function friendlyError(error: unknown): string {
  return error instanceof Error ? error.message : "Please check the pet age inputs.";
}

function PetAgeResult({ result }: { result: PetAgeEstimate }) {
  const petLabel = result.petKind === "dog" ? "Dog" : "Cat";
  const sizeLabel = result.dogSize
    ? ` · ${result.dogSize[0].toUpperCase()}${result.dogSize.slice(1)} dog`
    : "";

  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Pet age estimate</p>
      <div className="pet-estimate-panel">
        <strong>
          about {Math.round(result.humanYearsEstimate)} human years (estimate)
        </strong>
        <span>
          Based on the supplied AVMA-style age-equivalence pattern; not a precise
          biological conversion.
        </span>
      </div>
      <p className="inputs-used">
        Inputs used: {petLabel}, {result.ageYears}{" "}
        {result.ageYears === 1 ? "year" : "years"} and {result.ageMonths}{" "}
        {result.ageMonths === 1 ? "month" : "months"}
        {sizeLabel}
      </p>
    </div>
  );
}

export function PetOnline Age Calculatorulator() {
  const [petKind, setPetKind] = useState<PetKind>("dog");
  const [dogSize, setDogSize] = useState<DogSize>("medium");
  const [ageYears, setAgeYears] = useState("");
  const [ageMonths, setAgeMonths] = useState("");
  const [result, setResult] = useState<PetAgeEstimate | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);

  function refresh(
    nextPetKind: PetKind,
    nextYears: string,
    nextMonths: string,
    nextDogSize: DogSize,
  ) {
    try {
      setResult(
        calculatePetAgeEstimate(
          nextPetKind,
          Number(nextYears),
          Number(nextMonths),
          nextDogSize,
        ),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updatePetKind(value: PetKind) {
    setPetKind(value);
    if (hasCalculated) {
      refresh(value, ageYears, ageMonths, dogSize);
    }
  }

  function updateDogSize(value: DogSize) {
    setDogSize(value);
    if (hasCalculated) {
      refresh(petKind, ageYears, ageMonths, value);
    }
  }

  function updateAgeYears(value: string) {
    setAgeYears(value);
    if (hasCalculated) {
      refresh(petKind, value, ageMonths, dogSize);
    }
  }

  function updateAgeMonths(value: string) {
    setAgeMonths(value);
    if (hasCalculated) {
      refresh(petKind, ageYears, value, dogSize);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    refresh(petKind, ageYears, ageMonths, dogSize);
    setHasCalculated(true);
  }

  function handlePetKindChange(value: string) {
    if (value === "dog" || value === "cat") {
      updatePetKind(value);
    }
  }

  function handleDogSizeChange(value: string) {
    if (value === "small" || value === "medium" || value === "large") {
      updateDogSize(value);
    }
  }

  return (
    <CalculatorFrame
      eyebrow="A SIMPLE AGE-EQUIVALENCE ESTIMATE"
      onSubmit={handleSubmit}
      overline="Choose pet type and enter age"
      title="Estimate your pet's age"
    >
      <label className="pet-control-field">
        <span>Pet type</span>
        <select
          aria-label="Pet type"
          onChange={(event) => handlePetKindChange(event.target.value)}
          value={petKind}
        >
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
        </select>
      </label>
      {petKind === "dog" && (
        <label className="pet-control-field">
          <span>Dog size</span>
          <select
            aria-label="Dog size"
            onChange={(event) => handleDogSizeChange(event.target.value)}
            value={dogSize}
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </label>
      )}
      <div className="pet-age-fields">
        <label className="pet-control-field">
          <span>Pet age · years</span>
          <input
            aria-label="Pet age years"
            inputMode="numeric"
            min="0"
            onChange={(event) => updateAgeYears(event.target.value)}
            placeholder="Years"
            step="1"
            type="number"
            value={ageYears}
          />
        </label>
        <label className="pet-control-field">
          <span>Pet age · months</span>
          <input
            aria-label="Pet age months"
            inputMode="numeric"
            max="11"
            min="0"
            onChange={(event) => updateAgeMonths(event.target.value)}
            placeholder="0–11"
            step="1"
            type="number"
            value={ageMonths}
          />
        </label>
      </div>
      <p className="cutoff-note">
        Dogs: year 1 ≈ 15, year 2 adds 9, then add about 5/6/7 per year for
        small/medium/large dogs. Cats: 15, then 9, then about 4 per year.
      </p>
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result ? (
        <PetAgeResult result={result} />
      ) : (
        <p className="date-hint">
          Breed and health can affect development. This is an estimate, not
          veterinary advice.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Estimate Pet Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
