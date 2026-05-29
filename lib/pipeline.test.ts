import { expect, test, describe, mock, beforeEach } from "bun:test";
import { AggregatorPipeline } from "./pipeline";
import { CheckMENDClient } from "./checkmend";

describe("AggregatorPipeline", () => {
  let client: CheckMENDClient;
  let pipeline: AggregatorPipeline;

  beforeEach(() => {
    client = new CheckMENDClient("test", "test", "test");
    client.queryDueDiligence = mock(async () => ({
      make: "Apple",
      model: "iPhone 14",
      blocked: false,
      blocklist: [],
      stolen: [],
      claimdate: "2023-01-01 00:00:00",
      insurer: "Test"
    }));
    pipeline = new AggregatorPipeline(client);
  });

  test("should throw HTTP 400 Bad Request error if IMEI fails Luhn validation", async () => {
    // 123456789012345 fails Luhn. Valid one is 352099057635954
    await expect(pipeline.query("123456789012345")).rejects.toThrow("Invalid IMEI: Failed Luhn Check");
    expect(client.queryDueDiligence).not.toHaveBeenCalled();
  });

  test("should query CheckMEND if IMEI passes Luhn validation", async () => {
    // 352099057635951 is a valid IMEI with Luhn
    const result = await pipeline.query("352099057635951");
    expect(result.make).toBe("Apple");
    expect(client.queryDueDiligence).toHaveBeenCalled();
  });
});
