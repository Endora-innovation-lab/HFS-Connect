import { describe, expect, it } from 'vitest';
import { safeSpreadsheetCell } from '@/lib/utils';
import { getUserLinkState } from '../../supabase/functions/_shared/accountSafety';

describe('selected security protections', () => {
  it('keeps any auth account linked to application records', () => {
    expect(getUserLinkState([
      { data: [{ id: 'student-1' }], error: null },
      { data: [], error: null },
    ])).toBe('linked');
  });

  it('treats only fully checked accounts with no references as orphaned', () => {
    expect(getUserLinkState([
      { data: [], error: null },
      { data: [], error: null },
    ])).toBe('orphan');
    expect(getUserLinkState([
      { data: [], error: null },
      { data: null, error: new Error('query failed') },
    ])).toBe('unknown');
  });

  it('neutralizes formula-leading values while preserving ordinary values', () => {
    for (const formula of ['=SUM(A1:A2)', '+1+1', '-1+1', '@SUM(A1)']) {
      expect(safeSpreadsheetCell(formula)).toBe(`'${formula}`);
    }
    expect(safeSpreadsheetCell('\t=1+1')).toBe("'\t=1+1");
    expect(safeSpreadsheetCell('Silambam')).toBe('Silambam');
    expect(safeSpreadsheetCell(1300)).toBe(1300);
  });
});