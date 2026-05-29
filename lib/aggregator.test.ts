import { expect, test, describe } from "bun:test";
import { CheckMENDSchema } from "./aggregator";

describe("CheckMENDSchema Validation", () => {
  test("should validate a correct CheckMEND response", () => {
    const validResponse = {
      make: "Apple",
      model: "iPhone 14 Pro",
      blocked: false,
      blocklist: [{ date: "2023-01-01", status: "unblocked" }],
      stolen: [],
      claimdate: "2023-12-01 00:00:00",
      insurer: "Asurion",
    };

    const result = CheckMENDSchema.safeParse(validResponse);
    expect(result.success).toBe(true);
  });

  test("should fail if 'make' exceeds 50 characters", () => {
    const invalidResponse = {
      make: "A".repeat(51),
      model: "iPhone 14 Pro",
      blocked: false,
      blocklist: [],
      stolen: [],
      claimdate: "2023-12-01 00:00:00",
      insurer: "Asurion",
    };

    const result = CheckMENDSchema.safeParse(invalidResponse);
    expect(result.success).toBe(false);
  });

  test("should fail if 'claimdate' is not in YYYY-MM-DD 00:00:00 format", () => {
    const invalidResponse = {
      make: "Apple",
      model: "iPhone 14 Pro",
      blocked: false,
      blocklist: [],
      stolen: [],
      claimdate: "2023-12-01", // Missing time part
      insurer: "Asurion",
    };

    const result = CheckMENDSchema.safeParse(invalidResponse);
    expect(result.success).toBe(false);
  });
});
