export type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

export type AgeBreakdown = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
};

export type ChronologicalDetails = {
  age: AgeBreakdown;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  nextBirthday: CalendarDate;
  daysUntilNextBirthday: number;
  dayOfWeekBorn: string;
};

export type AgeDifferenceResult = {
  olderPerson: "A" | "B" | "same";
  duration: AgeBreakdown;
};

export type BabyAgeDetails = {
  actualAge: AgeBreakdown;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  correctedAge: AgeBreakdown | null;
  dueDateNotYetReached: boolean;
};

export type SchoolAgeDetails = {
  age: AgeBreakdown;
  minimumAge: number;
  minimumAgeMet: boolean;
};

export type KoreanAgeDetails = {
  internationalAge: AgeBreakdown;
  traditionalCountingAge: number;
};

export type LunarAgeDetails = {
  calendarAge: AgeBreakdown;
  totalDays: number;
  lunarYears: number;
  approximateMoonsLived: number;
};

export type DotWeek = {
  week: number;
  year: number;
  weekStart: CalendarDate;
  weekEnd: CalendarDate;
};

export type TireAgeDetails = DotWeek & {
  dotCode: string;
  manufactureDate: CalendarDate;
  usesExactManufactureDate: boolean;
  age: AgeBreakdown;
};

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }

  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  return 31;
}

function assertValidDate(date: CalendarDate, label: string): void {
  const isIntegerDate =
    Number.isInteger(date.year) &&
    Number.isInteger(date.month) &&
    Number.isInteger(date.day);

  if (
    !isIntegerDate ||
    date.year < 1 ||
    date.month < 1 ||
    date.month > 12 ||
    date.day < 1 ||
    date.day > daysInMonth(date.year, date.month)
  ) {
    throw new Error(`Please enter a valid ${label}.`);
  }
}

function toCalendarDayNumber(date: CalendarDate): number {
  const adjustedYear = date.year - (date.month <= 2 ? 1 : 0);
  const era = Math.floor(adjustedYear / 400);
  const yearOfEra = adjustedYear - era * 400;
  const shiftedMonth = date.month + (date.month > 2 ? -3 : 9);
  const dayOfYear = Math.floor((153 * shiftedMonth + 2) / 5) + date.day - 1;
  const dayOfEra =
    yearOfEra * 365 +
    Math.floor(yearOfEra / 4) -
    Math.floor(yearOfEra / 100) +
    dayOfYear;

  return era * 146_097 + dayOfEra - 719_468;
}

export function addMonthsClamped(
  date: CalendarDate,
  monthsToAdd: number,
): CalendarDate {
  assertValidDate(date, "date");
  if (!Number.isInteger(monthsToAdd)) {
    throw new Error("The number of months must be a whole number.");
  }

  const monthIndex = date.year * 12 + date.month - 1 + monthsToAdd;
  const year = Math.floor(monthIndex / 12);
  const month = (monthIndex % 12) + 1;
  const nextDate = {
    year,
    month,
    day: Math.min(date.day, daysInMonth(year, month)),
  };
  assertValidDate(nextDate, "calculated date");
  return nextDate;
}

export function compareDates(left: CalendarDate, right: CalendarDate): number {
  return toCalendarDayNumber(left) - toCalendarDayNumber(right);
}

export function daysBetweenDates(
  startDate: CalendarDate,
  endDate: CalendarDate,
): number {
  assertValidDate(startDate, "start date");
  assertValidDate(endDate, "end date");
  return toCalendarDayNumber(endDate) - toCalendarDayNumber(startDate);
}

function addCalendarDays(date: CalendarDate, daysToAdd: number): CalendarDate {
  assertValidDate(date, "date");
  if (!Number.isInteger(daysToAdd)) {
    throw new Error("The number of days must be a whole number.");
  }

  let { year, month, day } = date;
  const direction = Math.sign(daysToAdd);

  for (let remaining = Math.abs(daysToAdd); remaining > 0; remaining -= 1) {
    day += direction;
    if (day > daysInMonth(year, month)) {
      day = 1;
      month += 1;
      if (month > 12) {
        month = 1;
        year += 1;
      }
    } else if (day < 1) {
      month -= 1;
      if (month < 1) {
        month = 12;
        year -= 1;
      }
      day = daysInMonth(year, month);
    }
  }

  const result = { year, month, day };
  assertValidDate(result, "calculated date");
  return result;
}

function isoWeekOneMonday(year: number): CalendarDate {
  const januaryFourth = { year, month: 1, day: 4 };
  const weekdayFromMonday =
    ((toCalendarDayNumber(januaryFourth) + 3) % 7 + 7) % 7;
  return addCalendarDays(januaryFourth, -weekdayFromMonday);
}

export function getIsoWeekStart(year: number, week: number): CalendarDate {
  if (!Number.isInteger(year) || year < 1 || !Number.isInteger(week)) {
    throw new Error("Enter a valid DOT week and year.");
  }

  const firstMonday = isoWeekOneMonday(year);
  const nextYearFirstMonday = isoWeekOneMonday(year + 1);
  const weeksInYear = daysBetweenDates(firstMonday, nextYearFirstMonday) / 7;

  if (week < 1 || week > weeksInYear) {
    throw new Error("The DOT week number is not valid for that year.");
  }

  return addCalendarDays(firstMonday, (week - 1) * 7);
}

export function parseDotCode(dotCode: string): DotWeek {
  const normalizedCode = dotCode.trim();
  if (!/^\d{4}$/.test(normalizedCode)) {
    throw new Error("Enter the last four digits of the DOT date code.");
  }

  const week = Number(normalizedCode.slice(0, 2));
  const year = 2000 + Number(normalizedCode.slice(2));
  const weekStart = getIsoWeekStart(year, week);

  return {
    week,
    year,
    weekStart,
    weekEnd: addCalendarDays(weekStart, 6),
  };
}

export function calculateAge(
  birthDate: CalendarDate,
  endDate: CalendarDate,
): AgeBreakdown {
  assertValidDate(birthDate, "date of birth");
  assertValidDate(endDate, "end date");

  if (compareDates(birthDate, endDate) > 0) {
    throw new Error("Your date of birth cannot be in the future.");
  }

  let totalMonths =
    (endDate.year - birthDate.year) * 12 + endDate.month - birthDate.month;

  if (compareDates(addMonthsClamped(birthDate, totalMonths), endDate) > 0) {
    totalMonths -= 1;
  }

  const completedMonthsDate = addMonthsClamped(birthDate, totalMonths);

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: daysBetweenDates(completedMonthsDate, endDate),
    totalDays: daysBetweenDates(birthDate, endDate),
  };
}

export function calculateChronologicalDetails(
  birthDate: CalendarDate,
  ageOnDate: CalendarDate,
): ChronologicalDetails {
  assertValidDate(birthDate, "date of birth");
  assertValidDate(ageOnDate, "age-at date");

  if (compareDates(ageOnDate, birthDate) < 0) {
    throw new Error("The age-at date cannot be before the date of birth.");
  }

  const age = calculateAge(birthDate, ageOnDate);
  const monthsToCurrentYearBirthday =
    (ageOnDate.year - birthDate.year) * 12;
  let nextBirthday = addMonthsClamped(birthDate, monthsToCurrentYearBirthday);

  if (compareDates(nextBirthday, ageOnDate) <= 0) {
    nextBirthday = addMonthsClamped(birthDate, monthsToCurrentYearBirthday + 12);
  }

  const weekdayIndex = (toCalendarDayNumber(birthDate) + 4) % 7;

  return {
    age,
    totalMonths: age.years * 12 + age.months,
    totalWeeks: Math.floor(age.totalDays / 7),
    remainingWeekDays: age.totalDays % 7,
    // Date-only basis: whole calendar days converted at 24 hours per day.
    // No time of birth is collected, so these are not live-clock values.
    totalHours: age.totalDays * 24,
    totalMinutes: age.totalDays * 24 * 60,
    totalSeconds: age.totalDays * 24 * 60 * 60,
    nextBirthday,
    daysUntilNextBirthday: daysBetweenDates(ageOnDate, nextBirthday),
    dayOfWeekBorn: dayNames[(weekdayIndex + 7) % 7],
  };
}

export function calculateAgeDifference(
  firstBirthDate: CalendarDate,
  secondBirthDate: CalendarDate,
  today: CalendarDate = getLocalToday(),
): AgeDifferenceResult {
  assertValidDate(firstBirthDate, "first date of birth");
  assertValidDate(secondBirthDate, "second date of birth");
  assertValidDate(today, "current date");

  if (
    compareDates(firstBirthDate, today) > 0 ||
    compareDates(secondBirthDate, today) > 0
  ) {
    throw new Error("Birth dates cannot be in the future.");
  }

  const order = compareDates(firstBirthDate, secondBirthDate);
  if (order === 0) {
    return {
      olderPerson: "same",
      duration: calculateAge(firstBirthDate, secondBirthDate),
    };
  }

  const olderPerson = order < 0 ? "A" : "B";
  const olderDate = order < 0 ? firstBirthDate : secondBirthDate;
  const youngerDate = order < 0 ? secondBirthDate : firstBirthDate;

  return {
    olderPerson,
    duration: calculateAge(olderDate, youngerDate),
  };
}

export function calculateBabyAge(
  birthDate: CalendarDate,
  ageOnDate: CalendarDate,
  dueDate?: CalendarDate,
  today: CalendarDate = getLocalToday(),
): BabyAgeDetails {
  assertValidDate(birthDate, "date of birth");
  assertValidDate(today, "current date");
  if (compareDates(birthDate, today) > 0) {
    throw new Error("Your date of birth cannot be in the future.");
  }

  const actualAge = calculateAge(birthDate, ageOnDate);

  if (!dueDate) {
    return {
      actualAge,
      totalMonths: actualAge.years * 12 + actualAge.months,
      totalWeeks: Math.floor(actualAge.totalDays / 7),
      remainingWeekDays: actualAge.totalDays % 7,
      correctedAge: null,
      dueDateNotYetReached: false,
    };
  }

  assertValidDate(dueDate, "due date");
  if (compareDates(dueDate, birthDate) < 0) {
    throw new Error("The due date cannot be before the birth date.");
  }

  const dueDateNotYetReached = compareDates(dueDate, ageOnDate) > 0;

  return {
    actualAge,
    totalMonths: actualAge.years * 12 + actualAge.months,
    totalWeeks: Math.floor(actualAge.totalDays / 7),
    remainingWeekDays: actualAge.totalDays % 7,
    correctedAge: dueDateNotYetReached
      ? null
      : calculateAge(dueDate, ageOnDate),
    dueDateNotYetReached,
  };
}

export function calculateSchoolAge(
  birthDate: CalendarDate,
  cutoffDate: CalendarDate,
  minimumAge: number,
  today: CalendarDate = getLocalToday(),
): SchoolAgeDetails {
  assertValidDate(birthDate, "date of birth");
  if (!Number.isInteger(minimumAge) || minimumAge < 0) {
    throw new Error("Choose a valid minimum age in whole years.");
  }
  assertValidDate(today, "current date");
  if (compareDates(birthDate, today) > 0) {
    throw new Error("Your date of birth cannot be in the future.");
  }

  const age = calculateAge(birthDate, cutoffDate);
  return {
    age,
    minimumAge,
    minimumAgeMet: age.years >= minimumAge,
  };
}

export function calculateKoreanAges(
  birthDate: CalendarDate,
  ageOnDate: CalendarDate,
  today: CalendarDate = getLocalToday(),
): KoreanAgeDetails {
  const internationalAge = calculateAge(birthDate, ageOnDate);
  assertValidDate(today, "current date");

  if (compareDates(ageOnDate, today) > 0) {
    throw new Error("The age-on date cannot be in the future.");
  }

  if (compareDates(birthDate, today) > 0) {
    throw new Error("Your date of birth cannot be in the future.");
  }

  return {
    internationalAge,
    traditionalCountingAge: ageOnDate.year - birthDate.year + 1,
  };
}

export function calculateLunarAge(
  birthDate: CalendarDate,
  ageOnDate: CalendarDate,
  today: CalendarDate = getLocalToday(),
): LunarAgeDetails {
  const calendarAge = calculateAge(birthDate, ageOnDate);
  assertValidDate(today, "current date");

  if (compareDates(ageOnDate, today) > 0) {
    throw new Error("The age-on date cannot be in the future.");
  }

  if (compareDates(birthDate, today) > 0) {
    throw new Error("Your date of birth cannot be in the future.");
  }

  return {
    calendarAge,
    totalDays: calendarAge.totalDays,
    lunarYears: calendarAge.totalDays / 354.36708,
    approximateMoonsLived: calendarAge.totalDays / 29.53059,
  };
}

export function calculateTireAge(
  dotCode: string,
  ageOnDate: CalendarDate,
  manufactureDate?: CalendarDate,
  today: CalendarDate = getLocalToday(),
): TireAgeDetails {
  const dotWeek = parseDotCode(dotCode);
  assertValidDate(ageOnDate, "age-on date");
  assertValidDate(today, "current date");

  if (compareDates(ageOnDate, today) > 0) {
    throw new Error("The age-on date cannot be in the future.");
  }

  let startDate = dotWeek.weekStart;
  if (manufactureDate) {
    assertValidDate(manufactureDate, "manufacture date");
    if (
      compareDates(manufactureDate, dotWeek.weekStart) < 0 ||
      compareDates(manufactureDate, dotWeek.weekEnd) > 0
    ) {
      throw new Error("The manufacture date must fall within the DOT code week.");
    }
    startDate = manufactureDate;
  }

  if (compareDates(startDate, ageOnDate) > 0) {
    throw new Error("The manufacture date cannot be after the age-on date.");
  }

  return {
    ...dotWeek,
    dotCode: dotCode.trim(),
    manufactureDate: startDate,
    usesExactManufactureDate: Boolean(manufactureDate),
    age: calculateAge(startDate, ageOnDate),
  };
}

export function getDayOfWeek(date: CalendarDate): string {
  assertValidDate(date, "date");
  const weekdayIndex = (toCalendarDayNumber(date) + 4) % 7;
  return dayNames[(weekdayIndex + 7) % 7];
}

export function getLocalToday(): CalendarDate {
  const today = new Date();
  return {
    year: today.getFullYear(),
    month: today.getMonth() + 1,
    day: today.getDate(),
  };
}
