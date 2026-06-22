"use client";

const MONTHS = [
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

function daysInMonth(month: number, year: number) {
  if (!month) return 31;
  return new Date(year || 2000, month, 0).getDate();
}

export default function DateOfBirthInput({
  value,
  onChange,
  selectClassName,
  required = true,
}: {
  value: string;
  onChange: (value: string) => void;
  selectClassName: string;
  required?: boolean;
}) {
  const [yearStr, monthStr, dayStr] = value ? value.split("-") : ["", "", ""];
  const year = Number(yearStr) || 0;
  const month = Number(monthStr) || 0;
  const day = Number(dayStr) || 0;

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const maxDay = daysInMonth(month, year);
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);

  function emit(nextYear: number, nextMonth: number, nextDay: number) {
    if (!nextYear || !nextMonth || !nextDay) {
      onChange("");
      return;
    }
    const clampedDay = Math.min(nextDay, daysInMonth(nextMonth, nextYear));
    const pad = (n: number) => String(n).padStart(2, "0");
    onChange(`${nextYear}-${pad(nextMonth)}-${pad(clampedDay)}`);
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      <select
        aria-label="Month"
        required={required}
        value={month || ""}
        onChange={(event) => emit(year, Number(event.target.value), day)}
        className={selectClassName}
      >
        <option value="" disabled>
          Month
        </option>
        {MONTHS.map((label, index) => (
          <option key={label} value={index + 1}>
            {label}
          </option>
        ))}
      </select>

      <select
        aria-label="Day"
        required={required}
        value={day || ""}
        onChange={(event) => emit(year, month, Number(event.target.value))}
        className={selectClassName}
      >
        <option value="" disabled>
          Day
        </option>
        {days.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <select
        aria-label="Year"
        required={required}
        value={year || ""}
        onChange={(event) => emit(Number(event.target.value), month, day)}
        className={selectClassName}
      >
        <option value="" disabled>
          Year
        </option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}
