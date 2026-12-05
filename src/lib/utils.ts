import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isValid, parse } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function safeSpreadsheetCell(value: string | number): string | number {
  if (typeof value !== 'string') return value;
  return /^[\u0000-\u0020\uFEFF]*[=+\-@]/.test(value) ? `'${value}` : value;
}

export function getMonthEndDate(yearMonth: string): string {
  const [year, month] = yearMonth.split('-').map(Number);
  const lastDay = new Date(year, month, 0).getDate();
  return `${yearMonth}-${String(lastDay).padStart(2, '0')}`;
}

export function formatStudentDob(date: Date): string {
  return format(date, 'dd-MM-yyyy');
}

export function parseStudentDob(value: string): Date | undefined {
  if (!/^\d{2}-\d{2}-\d{4}$/.test(value)) return undefined;
  const parsed = parse(value, 'dd-MM-yyyy', new Date());
  return isValid(parsed) && format(parsed, 'dd-MM-yyyy') === value ? parsed : undefined;
}

export function studentDobToDateInput(value: string): string {
  const parsed = parseStudentDob(value);
  return parsed ? format(parsed, 'yyyy-MM-dd') : '';
}

export function dateInputToStudentDob(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const parsed = parse(value, 'yyyy-MM-dd', new Date());
  return isValid(parsed) && format(parsed, 'yyyy-MM-dd') === value
    ? formatStudentDob(parsed)
    : '';
}
