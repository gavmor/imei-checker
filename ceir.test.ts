import { expect, test, describe, mock, afterEach } from "bun:test";
import { getBlocklistStatus } from "./ceir";

describe("CEIR API Client", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test("fetches blocklist status successfully", async () => {
    global.fetch = mock(async () => {
      return new Response(JSON.stringify({
        status: "Blocked",
      }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    });

    const result = await getBlocklistStatus("123456789012345", "test_ceir_key");
    expect(result.status).toBe("Blocked");
  });

  test("throws error when CEIR API fails", async () => {
    global.fetch = mock(async () => {
      return new Response("Internal Server Error", {
        status: 500,
      });
    });

    expect(getBlocklistStatus("123456789012345", "test_ceir_key")).rejects.toThrow("CEIR API error: 500");
  });
});
