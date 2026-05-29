import { expect, test, describe, beforeEach, afterEach } from "bun:test";
import { loadConfig } from "./config";

describe("Configuration Module", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  test("loads valid configuration successfully", () => {
    process.env.GSMA_API_KEY = "test_gsma_key";
    process.env.CEIR_API_KEY = "test_ceir_key";
    
    const config = loadConfig();
    expect(config.GSMA_API_KEY).toBe("test_gsma_key");
    expect(config.CEIR_API_KEY).toBe("test_ceir_key");
  });

  test("throws error when GSMA_API_KEY is missing", () => {
    process.env.CEIR_API_KEY = "test_ceir_key";
    delete process.env.GSMA_API_KEY;
    
    expect(() => loadConfig()).toThrow();
  });

  test("throws error when CEIR_API_KEY is missing", () => {
    process.env.GSMA_API_KEY = "test_gsma_key";
    delete process.env.CEIR_API_KEY;
    
    expect(() => loadConfig()).toThrow();
  });
});
