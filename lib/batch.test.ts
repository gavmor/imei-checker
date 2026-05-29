import { expect, test, describe, mock, beforeEach } from "bun:test";
import { processBatch } from "./batch";
import { AggregatorPipeline } from "./pipeline";
import { CheckMENDResponse } from "./aggregator";

describe("processBatch", () => {
  let pipeline: AggregatorPipeline;

  beforeEach(() => {
    pipeline = new AggregatorPipeline();
    pipeline.query = mock(async (imei: string) => {
      if (imei === "352099057635951") {
        return {
          make: "Apple",
          model: "iPhone 14",
          blocked: false,
          blocklist: [],
          stolen: [],
          claimdate: "2023-01-01 00:00:00",
          insurer: "Test"
        } as CheckMENDResponse;
      }
      throw new Error("Invalid IMEI");
    });
  });

  test("should process an array of IMEIs and return results", async () => {
    const results = await processBatch(pipeline, ["352099057635951", "invalid"]);
    expect(results.length).toBe(2);
    
    expect(results[0].imei).toBe("352099057635951");
    expect(results[0].success).toBe(true);
    expect(results[0].data?.make).toBe("Apple");

    expect(results[1].imei).toBe("invalid");
    expect(results[1].success).toBe(false);
    expect(results[1].error).toBeDefined();
  });
});
