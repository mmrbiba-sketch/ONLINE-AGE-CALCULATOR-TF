import type { CalendarDate } from "@/lib/age";

export type DateInputValues = {
  day: string;
  month: string;
  year: string;
};

const dateFields: {
  key: keyof DateInputValues;
  label: string;
  placeholder: string;
}[] = [
  { key: "day", label: "Day", placeholder: "DD" },
  { key: "month", label: "Month", placeholder: "MM" },
  { key: "year", label: "Year", placeholder: "YYYY" },
];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function dateInputValuesFromDate(date: CalendarDate): DateInputValues {
  return {
    day: String(date.day),
    month: String(date.month),
    year: String(date.year),
  };
}

export function dateFromInputValues(
  values: DateInputValues,
): CalendarDate | null {
  if (!values.day || !values.month || !values.year) {
    return null;
  }

  return {
    day: Number(values.day),
    month: Number(values.month),
    year: Number(values.year),
  };
}

export function formatCalendarDate(date: CalendarDate): string {
  return `${date.day} ${monthNames[date.month - 1]} ${date.year}`;
}

export function CalendarDateInputs({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (field: keyof DateInputValues, nextValue: string) => void;
  value: DateInputValues;
}) {
  return (
    <fieldset className="date-entry-group">
      <legend>{label}</legend>
      <div className="date-inputs">
        {dateFields.map((field) => (
          <label className="date-field" key={field.key}>
            <span>{field.label}</span>
            <input
              aria-label={`${label} ${field.label.toLowerCase()}`}
              autoComplete="off"
              inputMode="numeric"
              onChange={(event) => onChange(field.key, event.target.value)}
              placeholder={field.placeholder}
              type="number"
              value={value[field.key]}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
