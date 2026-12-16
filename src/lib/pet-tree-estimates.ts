export type PetKind = "dog" | "cat";
export type DogSize = "small" | "medium" | "large";
export type TreeGrowthRate = "slow" | "medium" | "fast";

export type PetAgeEstimate = {
  petKind: PetKind;
  ageYears: number;
  ageMonths: number;
  dogSize: DogSize | null;
  humanYearsEstimate: number;
};

export type TreeAgeEstimate = {
  circumference: number;
  unit: "cm" | "in";
  circumferenceInches: number;
  diameterInches: number;
  growthRate: TreeGrowthRate;
  factorLow: number;
  factorHigh: number;
  factorExample: number;
  ageEstimateYears: number;
  ageRangeLow: number;
  ageRangeHigh: number;
};

const dogAnnualFactors: Record<DogSize, number> = {
  small: 5,
  medium: 6,
  large: 7,
};

const treeFactorBands: Record<
  TreeGrowthRate,
  { low: number; high: number }
> = {
  slow: { low: 2, high: 3 },
  medium: { low: 4, high: 5 },
  fast: { low: 6, high: 7 },
};

export function calculatePetAgeEstimate(
  petKind: PetKind,
  ageYears: number,
  ageMonths: number,
  dogSize: DogSize = "medium",
): PetAgeEstimate {
  if (petKind !== "dog" && petKind !== "cat") {
    throw new Error("Choose dog or cat as the pet type.");
  }
  if (
    !Number.isSafeInteger(ageYears) ||
    ageYears < 0 ||
    !Number.isInteger(ageMonths) ||
    ageMonths < 0 ||
    ageMonths > 11
  ) {
    throw new Error("Enter a valid pet age in whole years and 0 to 11 months.");
  }
  if (
    petKind === "dog" &&
    !Object.prototype.hasOwnProperty.call(dogAnnualFactors, dogSize)
  ) {
    throw new Error("Choose a valid dog size.");
  }

  const totalMonths = ageYears * 12 + ageMonths;
  if (!Number.isSafeInteger(totalMonths) || totalMonths === 0) {
    throw new Error("Enter a pet age greater than zero.");
  }

  let humanYearsEstimate: number;
  if (totalMonths <= 12) {
    humanYearsEstimate = (totalMonths / 12) * 15;
  } else if (totalMonths <= 24) {
    humanYearsEstimate = 15 + ((totalMonths - 12) / 12) * 9;
  } else {
    const laterYearFactor =
      petKind === "cat" ? 4 : dogAnnualFactors[dogSize];
    humanYearsEstimate =
      24 + ((totalMonths - 24) / 12) * laterYearFactor;
  }

  return {
    petKind,
    ageYears,
    ageMonths,
    dogSize: petKind === "dog" ? dogSize : null,
    humanYearsEstimate,
  };
}

export function calculateTreeAgeEstimate(
  circumference: number,
  unit: "cm" | "in",
  growthRate: TreeGrowthRate,
): TreeAgeEstimate {
  if (!Number.isFinite(circumference) || circumference <= 0) {
    throw new Error("Enter a circumference greater than zero.");
  }
  if (unit !== "cm" && unit !== "in") {
    throw new Error("Choose centimeters or inches for the circumference.");
  }
  if (!Object.prototype.hasOwnProperty.call(treeFactorBands, growthRate)) {
    throw new Error("Choose a slow, medium, or fast growth-factor range.");
  }

  const circumferenceInches = unit === "cm" ? circumference / 2.54 : circumference;
  const diameterInches = circumferenceInches / Math.PI;
  const { low: factorLow, high: factorHigh } = treeFactorBands[growthRate];
  const factorExample = (factorLow + factorHigh) / 2;
  const ageEstimateYears = diameterInches * factorExample;
  const ageRangeHighValue = diameterInches * factorHigh;
  if (
    !Number.isFinite(diameterInches) ||
    !Number.isFinite(ageEstimateYears) ||
    !Number.isFinite(ageRangeHighValue) ||
    ageRangeHighValue > Number.MAX_SAFE_INTEGER
  ) {
    throw new Error("Enter a smaller circumference for a valid estimate.");
  }

  return {
    circumference,
    unit,
    circumferenceInches,
    diameterInches,
    growthRate,
    factorLow,
    factorHigh,
    factorExample,
    ageEstimateYears,
    ageRangeLow: Math.floor(diameterInches * factorLow),
    ageRangeHigh: Math.ceil(ageRangeHighValue),
  };
}
