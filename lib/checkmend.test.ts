import { expect, test, describe, mock, beforeEach } from "bun:test";
import { CheckMENDClient } from "./checkmend";

describe("CheckMENDClient", () => {
  const apiKey = "test-api-key";
  const businessUnit = "BU-123";
  const storeId = "STORE-456";
  let client: CheckMENDClient;

  beforeEach(() => {
    client = new CheckMENDClient(apiKey, businessUnit, storeId);
    // Mock the global fetch
    global.fetch = mock();
  });

  test("should throw if initialized without API key", () => {
    expect(() => new CheckMENDClient("", businessUnit, storeId)).toThrow("API key is required");
  });

  test("should authenticate and include business unit/store in Due Diligence query", async () => {
    const mockResponse = {
      make: "Apple",
      model: "iPhone 14",
      blocked: false,
      blocklist: [],
      stolen: [],
      claimdate: "2023-01-01 00:00:00",
      insurer: "TestInsurer"
    };
    (global.fetch as any).mockResolvedValue(new Response(JSON.stringify(mockResponse)));

    await client.queryDueDiligence("123456789012345");
    
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/due-diligence"),
      expect.objectContaining({
        headers: expect.objectContaining({
          "Authorization": `Bearer ${apiKey}`,
          "X-Business-Unit": businessUnit,
          "X-Store-ID": storeId
        })
      })
    );
  });

  test("should fetch human-readable PDF certificate", async () => {
    const mockPdfBuffer = new ArrayBuffer(8);
    (global.fetch as any).mockResolvedValue(new Response(mockPdfBuffer, {
      headers: { "Content-Type": "application/pdf" }
    }));

    const pdf = await client.getCertificatePdf("123456789012345");
    expect(pdf).toBeInstanceOf(ArrayBuffer);
  });

  test("should throw error on rate limit (HTTP 429) and exit", async () => {
    (global.fetch as any).mockResolvedValue(new Response("Rate limit exceeded", { status: 429 }));
    
    expect(client.queryDueDiligence("123456789012345")).rejects.toThrow("Rate limit exceeded");
  });

  test("should query ClaimsCheck endpoint", async () => {
    (global.fetch as any).mockResolvedValue(new Response(JSON.stringify({ claimdate: "2023-01-01 00:00:00", insurer: "Test" })));
    const response = await client.queryClaimsCheck("123456789012345");
    expect(response.insurer).toBe("Test");
  });

  test("should query Make & Model Extended endpoint", async () => {
    (global.fetch as any).mockResolvedValue(new Response(JSON.stringify({ make: "Apple", model: "iPhone 14" })));
    const response = await client.queryMakeAndModel("123456789012345");
    expect(response.make).toBe("Apple");
  });

  test("should register for Status Change Alerts", async () => {
    (global.fetch as any).mockResolvedValue(new Response(JSON.stringify({ success: true })));
    const result = await client.registerStatusChangeAlert("123456789012345", "https://webhook.site/test");
    expect(result).toBe(true);
  });
});
