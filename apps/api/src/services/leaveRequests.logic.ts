// Pure, DB-free logic for leave requests — kept separate from
// leaveRequests.service.ts so it's testable without a database.

/** Inclusive calendar-day count (SRS Section 4): same start/end date is 1 day. */
export function calculateDayCount(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((end.getTime() - start.getTime()) / msPerDay) + 1;
}

/** AC-4: the refusal message must name the shortfall. */
export function formatShortfallMessage(params: {
  requested: number;
  typeName: string;
  remaining: number;
}): string {
  return `Requested ${params.requested} day(s) of ${params.typeName}; only ${params.remaining} remaining.`;
}
