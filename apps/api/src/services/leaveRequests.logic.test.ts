import { describe, expect, it } from "vitest";
import { calculateDayCount, formatShortfallMessage, isValidDateString } from "./leaveRequests.logic.js";

describe("isValidDateString", () => {
  it("accepts a well-formed calendar date", () => {
    expect(isValidDateString("2026-08-10")).toBe(true);
  });

  it("rejects a non-existent calendar date", () => {
    expect(isValidDateString("2026-02-30")).toBe(false);
  });

  it("rejects garbage input", () => {
    expect(isValidDateString("not-a-date")).toBe(false);
    expect(isValidDateString("")).toBe(false);
    expect(isValidDateString("2026/08/10")).toBe(false);
  });
});

describe("calculateDayCount", () => {
  it("counts a single-day request as 1 day (SRS Section 4)", () => {
    expect(calculateDayCount("2026-08-10", "2026-08-10")).toBe(1);
  });

  it("counts a multi-day range inclusively", () => {
    expect(calculateDayCount("2026-08-10", "2026-08-14")).toBe(5);
  });

  it("counts across a month boundary inclusively", () => {
    expect(calculateDayCount("2026-08-30", "2026-09-02")).toBe(4);
  });
});

describe("formatShortfallMessage", () => {
  it("names the shortfall per AC-4", () => {
    expect(
      formatShortfallMessage({ requested: 5, typeName: "Casual", remaining: 3 }),
    ).toBe("Requested 5 day(s) of Casual; only 3 remaining.");
  });

  it("handles a remaining balance of 0", () => {
    expect(
      formatShortfallMessage({ requested: 1, typeName: "Sick", remaining: 0 }),
    ).toBe("Requested 1 day(s) of Sick; only 0 remaining.");
  });
});
