import { test, expect, describe } from "bun:test";
import { validateLuhn, sanitizeInput, computeCheckDigit } from "./luhn.ts";

describe("Luhn Algorithm", () => {
  test("sanitizeInput strips non-numeric characters", () => {
    expect(sanitizeInput("12-34 56")).toBe("123456");
    expect(sanitizeInput("1a2b3c")).toBe("123");
    expect(sanitizeInput("")).toBe("");
  });

  test("validateLuhn correctly validates check digits", () => {
    // Known valid IMEI (15 digits)
    expect(validateLuhn("356606110903337")).toBe(true);
    // Known invalid IMEI (wrong check digit)
    expect(validateLuhn("356606110903338")).toBe(false);
    
    // Known valid IMEISV (16 digits - actually for IMEISV the first 14 digits + SVN are used. Wait, Luhn algorithm itself just works on any string of digits according to the spec: "Allow any length as long as it passes the Luhn check")
    expect(validateLuhn("79927398713")).toBe(true); // Wikipedia example valid Luhn
  });

  test("computeCheckDigit computes the 15th digit for a 14-digit input", () => {
    expect(computeCheckDigit("35660611090333")).toBe("7");
    // Should throw or handle non-14 digit inputs, or just compute for whatever length
    expect(computeCheckDigit("7992739871")).toBe("3");
  });
});
