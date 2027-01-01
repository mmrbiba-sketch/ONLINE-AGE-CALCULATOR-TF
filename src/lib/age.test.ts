import { describe, expect, it } from "vitest";
import {
  calculateAge,
  calculateAgeDifference,
  calculateBabyAge,
  calculateChronologicalDetails,
  calculateKoreanAges,
  calculateLunarAge,
  calculateSchoolAge,
  calculateTireAge,
  type CalendarDate,
} from "./age";
import {
  calculatePetAgeEstimate,
  calculateTreeAgeEstimate,
} from "./pet-tree-estimates";

describe("calculateAge", () => {
  it("calculates a standard age and total days", () => {
    const result = calculateAge(
      { year: 1990, month: 6, day: 15 },
      { year: 2026, month: 12, day: 15 },
    );

    expect(result).toEqual({
      years: 36,
      months: 6,
      days: 0,
      totalDays: 13_332,
    });
  });

  it("reaches a leap-day birthday on February 28 in a non-leap year", () => {
    const result = calculateAge(
      { year: 2000, month: 2, day: 29 },
      { year: 2026, month: 2, day: 28 },
    );

    expect(result).toMatchObject({ years: 26, months: 0, days: 0 });
  });

  it("clamps month addition for a month-end birth date", () => {
    const result = calculateAge(
      { year: 2025, month: 1, day: 31 },
      { year: 2025, month: 3, day: 1 },
    );

    expect(result).toMatchObject({ years: 0, months: 1, days: 1 });
  });

  it("rejects a future date of birth with a friendly message", () => {
    const birthDate: CalendarDate = { year: 2026, month: 12, day: 17 };
    const endDate: CalendarDate = { year: 2026, month: 12, day: 16 };

    expect(() => calculateAge(birthDate, endDate)).toThrow(
      "Your date of birth cannot be in the future.",
    );
  });

  it("shows international and traditional Korean ages separately", () => {
    const result = calculateKoreanAges(
      { year: 1990, month: 6, day: 15 },
      { year: 2026, month: 12, day: 15 },
      { year: 2026, month: 12, day: 15 },
    );

    expect(result.internationalAge).toMatchObject({
      years: 36,
      months: 6,
      days: 0,
    });
    expect(result.traditionalCountingAge).toBe(37);
  });

  it("calculates lunar-year and moon estimates from exact calendar days", () => {
    const result = calculateLunarAge(
      { year: 1990, month: 6, day: 15 },
      { year: 2026, month: 12, day: 15 },
      { year: 2026, month: 12, day: 15 },
    );

    expect(result.totalDays).toBe(13_332);
    expect(result.lunarYears).toBeCloseTo(37.62, 2);
    expect(result.approximateMoonsLived).toBeCloseTo(451.46, 2);
  });

  it("calculates tire age from the DOT week-start anchor", () => {
    const result = calculateTireAge(
      "2319",
      { year: 2026, month: 12, day: 15 },
      undefined,
      { year: 2026, month: 12, day: 15 },
    );

    expect(result.weekStart).toEqual({ year: 2019, month: 6, day: 3 });
    expect(result.age).toMatchObject({
      years: 7,
      months: 6,
      days: 12,
    });
    expect(result.usesExactManufactureDate).toBe(false);
  });

  it("accepts an exact manufacture date only within the encoded DOT week", () => {
    const validDate = { year: 2019, month: 6, day: 5 };
    const ageOnDate = { year: 2026, month: 12, day: 15 };
    const result = calculateTireAge(
      "2319",
      ageOnDate,
      validDate,
      ageOnDate,
    );

    expect(result.manufactureDate).toEqual(validDate);
    expect(result.usesExactManufactureDate).toBe(true);
    expect(() =>
      calculateTireAge(
        "2319",
        ageOnDate,
        { year: 2019, month: 6, day: 10 },
        ageOnDate,
      ),
    ).toThrow("The manufacture date must fall within the DOT code week.");
  });

  it("rejects future age-on dates and invalid DOT weeks", () => {
    expect(() =>
      calculateKoreanAges(
        { year: 1990, month: 6, day: 15 },
        { year: 2027, month: 1, day: 1 },
        { year: 2026, month: 12, day: 15 },
      ),
    ).toThrow("The age-on date cannot be in the future.");
    expect(() =>
      calculateTireAge(
        "5419",
        { year: 2026, month: 12, day: 15 },
        undefined,
        { year: 2026, month: 12, day: 15 },
      ),
    ).toThrow("The DOT week number is not valid for that year.");
  });

  it("calculates chronological totals and the next birthday", () => {
    const result = calculateChronologicalDetails(
      { year: 1990, month: 6, day: 15 },
      { year: 2026, month: 12, day: 15 },
    );

    expect(result.age).toMatchObject({
      years: 36,
      months: 6,
      days: 0,
      totalDays: 13_332,
    });
    expect(result.totalWeeks).toBe(1_904);
    expect(result.remainingWeekDays).toBe(4);
    expect(result.totalMonths).toBe(438);
    expect(result.totalHours).toBe(13_332 * 24);
    expect(result.totalMinutes).toBe(13_332 * 24 * 60);
    expect(result.totalSeconds).toBe(13_332 * 24 * 60 * 60);
    expect(result.nextBirthday).toEqual({ year: 2027, month: 6, day: 15 });
    expect(result.daysUntilNextBirthday).toBe(182);
    expect(result.dayOfWeekBorn).toBe("Friday");
  });

  it("calculates age at a future age-at date", () => {
    const result = calculateChronologicalDetails(
      { year: 2000, month: 1, day: 31 },
      { year: 2030, month: 3, day: 1 },
    );

    expect(result.age).toMatchObject({ years: 30, months: 1, days: 1 });
    expect(result.totalMonths).toBe(361);
    expect(result.nextBirthday).toEqual({ year: 2031, month: 1, day: 31 });
  });

  it("rejects an age-at date before the date of birth", () => {
    expect(() =>
      calculateChronologicalDetails(
        { year: 2000, month: 6, day: 15 },
        { year: 2000, month: 6, day: 14 },
      ),
    ).toThrow("The age-at date cannot be before the date of birth.");
  });

  it("uses February 28 for a leap-day next birthday in a non-leap year", () => {
    const result = calculateChronologicalDetails(
      { year: 2000, month: 2, day: 29 },
      { year: 2026, month: 2, day: 28 },
    );

    expect(result.age).toMatchObject({ years: 26, months: 0, days: 0 });
    expect(result.nextBirthday).toEqual({ year: 2027, month: 2, day: 28 });
  });

  it("calculates an ordered age difference without negative values", () => {
    const result = calculateAgeDifference(
      { year: 1985, month: 3, day: 10 },
      { year: 1990, month: 6, day: 15 },
      { year: 2026, month: 12, day: 16 },
    );

    expect(result).toEqual({
      olderPerson: "A",
      duration: {
        years: 5,
        months: 3,
        days: 5,
        totalDays: 1_923,
      },
    });
  });

  it("keeps an age difference non-negative when the input order is reversed", () => {
    const result = calculateAgeDifference(
      { year: 1990, month: 6, day: 15 },
      { year: 1985, month: 3, day: 10 },
      { year: 2026, month: 12, day: 16 },
    );

    expect(result.olderPerson).toBe("B");
    expect(result.duration).toMatchObject({
      years: 5,
      months: 3,
      days: 5,
      totalDays: 1_923,
    });
  });

  it("reports equal birth dates without naming an older person", () => {
    const date: CalendarDate = { year: 2000, month: 1, day: 1 };
    const result = calculateAgeDifference(
      date,
      date,
      { year: 2026, month: 12, day: 16 },
    );

    expect(result.olderPerson).toBe("same");
    expect(result.duration.totalDays).toBe(0);
  });

  it("calculates baby age in months and weeks", () => {
    const result = calculateBabyAge(
      { year: 2026, month: 9, day: 1 },
      { year: 2026, month: 12, day: 15 },
    );

    expect(result.actualAge).toMatchObject({
      years: 0,
      months: 3,
      days: 14,
      totalDays: 105,
    });
    expect(result.totalWeeks).toBe(15);
    expect(result.remainingWeekDays).toBe(0);
    expect(result.totalMonths).toBe(3);
  });

  it("keeps baby months as a total rather than wrapping after one year", () => {
    const result = calculateBabyAge(
      { year: 2025, month: 1, day: 1 },
      { year: 2026, month: 4, day: 1 },
    );

    expect(result.totalMonths).toBe(15);
  });

  it("does not produce a negative corrected age before the due date", () => {
    const result = calculateBabyAge(
      { year: 2026, month: 9, day: 1 },
      { year: 2026, month: 12, day: 15 },
      { year: 2026, month: 12, day: 20 },
    );

    expect(result.dueDateNotYetReached).toBe(true);
    expect(result.correctedAge).toBeNull();
  });

  it("calculates a non-negative corrected age after the due date", () => {
    const result = calculateBabyAge(
      { year: 2026, month: 9, day: 1 },
      { year: 2026, month: 12, day: 21 },
      { year: 2026, month: 12, day: 20 },
    );

    expect(result.dueDateNotYetReached).toBe(false);
    expect(result.correctedAge).toMatchObject({
      years: 0,
      months: 0,
      days: 1,
      totalDays: 1,
    });
  });

  it("rejects a future baby birth date even when the age-on date is later", () => {
    expect(() =>
      calculateBabyAge(
        { year: 2027, month: 1, day: 1 },
        { year: 2027, month: 2, day: 1 },
        undefined,
        { year: 2026, month: 12, day: 16 },
      ),
    ).toThrow("Your date of birth cannot be in the future.");
  });

  it("checks a selected school minimum age on the editable cutoff date", () => {
    const result = calculateSchoolAge(
      { year: 2021, month: 8, day: 31 },
      { year: 2026, month: 9, day: 1 },
      5,
    );

    expect(result.age).toMatchObject({ years: 5, months: 0, days: 1 });
    expect(result.minimumAgeMet).toBe(true);
    expect(
      calculateSchoolAge(
        { year: 2021, month: 8, day: 31 },
        { year: 2026, month: 9, day: 1 },
        6,
        { year: 2026, month: 12, day: 16 },
      ).minimumAgeMet,
    ).toBe(false);
  });

  it("rejects a future birth date for school age", () => {
    expect(() =>
      calculateSchoolAge(
        { year: 2027, month: 1, day: 1 },
        { year: 2027, month: 9, day: 1 },
        5,
        { year: 2026, month: 12, day: 16 },
      ),
    ).toThrow("Your date of birth cannot be in the future.");
  });

  it("uses the supplied staged estimates for a medium dog and a cat", () => {
    const mediumDog = calculatePetAgeEstimate("dog", 5, 0, "medium");
    const cat = calculatePetAgeEstimate("cat", 5, 0);

    expect(mediumDog.humanYearsEstimate).toBe(42);
    expect(cat.humanYearsEstimate).toBe(36);
  });

  it("applies the selected dog-size factor to years after the second year", () => {
    expect(calculatePetAgeEstimate("dog", 5, 0, "small").humanYearsEstimate).toBe(
      39,
    );
    expect(calculatePetAgeEstimate("dog", 5, 0, "large").humanYearsEstimate).toBe(
      45,
    );
  });

  it("converts tree circumference to diameter and returns a factor range", () => {
    const result = calculateTreeAgeEstimate(100, "cm", "medium");

    expect(result.diameterInches).toBeCloseTo(12.53, 1);
    expect(result.factorExample).toBe(4.5);
    expect(result.ageEstimateYears).toBeCloseTo(56.4, 0);
    expect(result.ageRangeLow).toBe(50);
    expect(result.ageRangeHigh).toBe(63);
  });

  it("rejects zero pet ages and zero or invalid tree circumference", () => {
    expect(() => calculatePetAgeEstimate("cat", 0, 0)).toThrow(
      "Enter a pet age greater than zero.",
    );
    expect(() => calculatePetAgeEstimate("dog", 1, 12, "medium")).toThrow(
      "Enter a valid pet age in whole years and 0 to 11 months.",
    );
    expect(() => calculateTreeAgeEstimate(0, "cm", "medium")).toThrow(
      "Enter a circumference greater than zero.",
    );
    expect(() => calculateTreeAgeEstimate(Number.NaN, "cm", "medium")).toThrow(
      "Enter a circumference greater than zero.",
    );
  });
});
