import { describe, expect, it } from 'vitest';
import {
  dateInputToStudentDob,
  formatStudentDob,
  parseStudentDob,
  studentDobToDateInput,
} from '@/lib/utils';

describe('student date of birth format', () => {
  it('formats calendar dates as dd-mm-yyyy', () => {
    expect(formatStudentDob(new Date(2015, 7, 15))).toBe('15-08-2015');
  });

  it('reads and preserves an existing dd-mm-yyyy date', () => {
    const date = parseStudentDob('15-08-2015');
    expect(date).toBeInstanceOf(Date);
    expect(date ? formatStudentDob(date) : undefined).toBe('15-08-2015');
  });

  it('converts the native date input value to the student password format', () => {
    expect(dateInputToStudentDob('2015-08-15')).toBe('15-08-2015');
  });

  it('preloads an existing student DOB into the native date input', () => {
    expect(studentDobToDateInput('15-08-2015')).toBe('2015-08-15');
  });

  it('rejects invalid native date input values', () => {
    expect(dateInputToStudentDob('2015-02-31')).toBe('');
  });

  it('rejects malformed or impossible dates', () => {
    expect(parseStudentDob('2015-08-15')).toBeUndefined();
    expect(parseStudentDob('31-02-2015')).toBeUndefined();
  });
});