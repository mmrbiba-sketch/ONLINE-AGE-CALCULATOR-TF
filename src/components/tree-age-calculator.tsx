"use client";

import { useState, type FormEvent } from "react";
import {
  calculateTreeAgeEstimate,
  type TreeAgeEstimate,
  type TreeGrowthRate,
} from "@/lib/pet-tree-estimates";
import { CalculatorFrame } from "./calculator-frame";

function friendlyError(error: unknown): string {
  return error instanceof Error ? error.message : "Please check the tree inputs.";
}

function TreeAgeResult({ result }: { result: TreeAgeEstimate }) {
  const factorLabel = `${result.factorLow}–${result.factorHigh}`;

  return (
    <div aria-live="polite" className="calculator-result">
      <p className="result-kicker">Estimated tree age range</p>
      <div className="tree-estimate-panel">
        <strong>
          about {result.ageEstimateYears.toFixed(0)} years (estimate)
        </strong>
        <span>
          Range: about {result.ageRangeLow}–{result.ageRangeHigh} years using
          factors {factorLabel}.
        </span>
      </div>
      <div className="extra-result-grid">
        <div>
          <span>Diameter</span>
          <strong>{result.diameterInches.toFixed(1)} inches</strong>
        </div>
        <div>
          <span>Example factor</span>
          <strong>{result.factorExample.toFixed(1)}</strong>
        </div>
      </div>
      <p className="inputs-used">
        Inputs used: circumference {result.circumference} {result.unit} ·{" "}
        {result.growthRate} growth range ({factorLabel}; example factor{" "}
        {result.factorExample.toFixed(1)})
      </p>
    </div>
  );
}

export function TreeOnline Age Calculatorulator() {
  const [circumference, setCircumference] = useState("");
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [growthRate, setGrowthRate] = useState<TreeGrowthRate>("medium");
  const [result, setResult] = useState<TreeAgeEstimate | null>(null);
  const [error, setError] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);

  function refresh(
    nextCircumference: string,
    nextUnit: "cm" | "in",
    nextGrowthRate: TreeGrowthRate,
  ) {
    try {
      setResult(
        calculateTreeAgeEstimate(
          Number(nextCircumference),
          nextUnit,
          nextGrowthRate,
        ),
      );
      setError("");
    } catch (caughtError) {
      setResult(null);
      setError(friendlyError(caughtError));
    }
  }

  function updateCircumference(value: string) {
    setCircumference(value);
    if (hasCalculated) {
      refresh(value, unit, growthRate);
    }
  }

  function updateUnit(value: "cm" | "in") {
    setUnit(value);
    if (hasCalculated) {
      refresh(circumference, value, growthRate);
    }
  }

  function updateGrowthRate(value: TreeGrowthRate) {
    setGrowthRate(value);
    if (hasCalculated) {
      refresh(circumference, unit, value);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    refresh(circumference, unit, growthRate);
    setHasCalculated(true);
  }

  function handleUnitChange(value: string) {
    if (value === "cm" || value === "in") {
      updateUnit(value);
    }
  }

  function handleGrowthRateChange(value: string) {
    if (value === "slow" || value === "medium" || value === "fast") {
      updateGrowthRate(value);
    }
  }

  return (
    <CalculatorFrame
      eyebrow="A CIRCUMFERENCE-BASED ESTIMATE"
      onSubmit={handleSubmit}
      overline="Select units and a growth-factor band"
      title="Estimate tree age"
    >
      <label className="tree-circumference-field">
        <span>Trunk circumference</span>
        <div className="tree-measure-row">
          <input
            aria-label="Trunk circumference"
            inputMode="decimal"
            min="0"
            onChange={(event) => updateCircumference(event.target.value)}
            placeholder="e.g. 100"
            step="any"
            type="number"
            value={circumference}
          />
          <select
            aria-label="Circumference unit"
            onChange={(event) => handleUnitChange(event.target.value)}
            value={unit}
          >
            <option value="cm">cm</option>
            <option value="in">inches</option>
          </select>
        </div>
      </label>
      <label className="pet-control-field">
        <span>Species growth-factor range (choose the closest example)</span>
        <select
          aria-label="Growth-factor range"
          onChange={(event) => handleGrowthRateChange(event.target.value)}
          value={growthRate}
        >
          <option value="slow">Slow · example factors 2–3 (midpoint 2.5)</option>
          <option value="medium">
            Medium · example factors 4–5 (midpoint 4.5)
          </option>
          <option value="fast">Fast · example factors 6–7 (midpoint 6.5)</option>
        </select>
      </label>
      <p className="cutoff-note">
        Measure around the trunk at 1.4 m (about 4.5 ft) above the ground.
        Factor bands are illustrative; species and growing conditions vary.
      </p>
      {error && (
        <p className="date-error" role="alert">
          {error}
        </p>
      )}
      {result ? (
        <TreeAgeResult result={result} />
      ) : (
        <p className="date-hint">
          Diameter = circumference ÷ π. Age is an estimate from diameter in
          inches and a user-selected growth factor, not a tree-ring count.
        </p>
      )}
      <button className="calculate-button" type="submit">
        Estimate Tree Age <span aria-hidden="true">↗</span>
      </button>
    </CalculatorFrame>
  );
}
