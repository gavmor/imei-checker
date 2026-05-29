import { expect, test, describe, mock, afterEach } from "bun:test";
import { performLookup } from "./lookup";

describe("Lookup Integration", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test("aggregates API responses correctly", async () => {
    global.fetch = mock(async (url: any) => {
      if (url.includes("camaraproject")) {
        return new Response(JSON.stringify({ make: "Apple", model: "iPhone 13" }));
      }
      if (url.includes("checkmend")) {
        return new Response(JSON.stringify({ status: "Active" }));
      }
      return new Response("Not found", { status: 404 });
    });

    const result = await performLookup("123456789012345", {
      GSMA_API_KEY: "test_gsma",
      CEIR_API_KEY: "test_ceir"
    });

    expect(result).toEqual({
      imei: "123456789012345",
      make: "Apple",
      model: "iPhone 13",
      blocklistStatus: "Active"
    });
  });

  test("handles partial failures appropriately", async () => {
    global.fetch = mock(async (url: any) => {
      if (url.includes("camaraproject")) {
        return new Response(JSON.stringify({ make: "Samsung", model: "Galaxy S21" }));
      }
      if (url.includes("checkmend")) {
        return new Response("Error", { status: 500 });
      }
      return new Response("Not found", { status: 404 });
    });

    expect(performLookup("123456789012345", {
      GSMA_API_KEY: "test_gsma",
      CEIR_API_KEY: "test_ceir"
    })).rejects.toThrow();
  });
});
