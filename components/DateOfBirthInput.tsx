"use client";

import { useEffect, useState } from "react";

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

function parseDateValue(value: string) {
  const [yearStr, monthStr, dayStr] = value ? value.split("-") : ["", "", ""];

  return {
    year: Number(yearStr) || 0,
    month: Number(monthStr) || 0,
    day: Number(dayStr) || 0,
  };
}

function formatDateValue(year: number, month: number, day: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${year}-${pad(month)}-${pad(day)}`;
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
  const parsedValue = parseDateValue(value);
  const [year, setYear] = useState(parsedValue.year);
  const [month, setMonth] = useState(parsedValue.month);
  const [day, setDay] = useState(parsedValue.day);

  useEffect(() => {
    const nextValue = parseDateValue(value);
    setYear(nextValue.year);
    setMonth(nextValue.month);
    setDay(nextValue.day);
  }, [value]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const maxDay = daysInMonth(month, year);
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);

  function emit(nextYear: number, nextMonth: number, nextDay: number) {
    const clampedDay = Math.min(nextDay, daysInMonth(nextMonth, nextYear));

    setYear(nextYear);
    setMonth(nextMonth);
    setDay(clampedDay || 0);

    if (!nextYear || !nextMonth || !clampedDay) {
      onChange("");
      return;
    }

    onChange(formatDateValue(nextYear, nextMonth, clampedDay));
  }

  // Chromium renders the popup list with these colors; Firefox/Safari fall
  // back to the OS picker and ignore them, but the trigger itself (the only
  // part every browser lets us style) still matches via selectClassName.
  const optionStyle = { backgroundColor: "#1A1A20", color: "#F7F3EC" };

  return (
    <div className="grid grid-cols-3 gap-2">
      <select
        aria-label="Month"
        required={required}
        value={month || ""}
        onChange={(event) => emit(year, Number(event.target.value), day)}
        className={selectClassName}
      >
        <option value="" disabled style={optionStyle}>
          Month
        </option>
        {MONTHS.map((label, index) => (
          <option key={label} value={index + 1} style={optionStyle}>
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
        <option value="" disabled style={optionStyle}>
          Day
        </option>
        {days.map((d) => (
          <option key={d} value={d} style={optionStyle}>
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
        <option value="" disabled style={optionStyle}>
          Year
        </option>
        {years.map((y) => (
          <option key={y} value={y} style={optionStyle}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}
