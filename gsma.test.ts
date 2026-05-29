import { expect, test, describe, mock, afterEach } from "bun:test";
import { getDeviceMakeAndModel } from "./gsma";

describe("GSMA API Client", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test("fetches device make and model successfully", async () => {
    global.fetch = mock(async () => {
      return new Response(JSON.stringify({
        make: "Apple",
        model: "iPhone 13",
      }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    });

    const result = await getDeviceMakeAndModel("123456789012345", "test_gsma_key");
    expect(result.make).toBe("Apple");
    expect(result.model).toBe("iPhone 13");
  });

  test("throws error when GSMA API fails", async () => {
    global.fetch = mock(async () => {
      return new Response("Unauthorized", {
        status: 401,
      });
    });

    expect(getDeviceMakeAndModel("123456789012345", "test_gsma_key")).rejects.toThrow("GSMA API error: 401");
  });
});
