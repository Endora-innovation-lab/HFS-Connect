export type UserReferenceCheck = {
  data: unknown[] | null;
  error: unknown | null;
};

export type UserLinkState = 'orphan' | 'linked' | 'unknown';

export function getUserLinkState(checks: UserReferenceCheck[]): UserLinkState {
  if (checks.length === 0 || checks.some(({ error }) => error !== null)) {
    return 'unknown';
  }

  return checks.every(({ data }) => Array.isArray(data) && data.length === 0)
    ? 'orphan'
    : 'linked';
}