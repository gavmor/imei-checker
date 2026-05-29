import { test, expect } from "bun:test";
import { $ } from "bun";

test("validate command requires --imei flag", async () => {
  const result = await $`bun run index.ts validate`.nothrow().quiet();
  expect(result.exitCode).not.toBe(0);
});

test("validate command accepts --imei flag", async () => {
  const result = await $`bun run index.ts validate --imei 123456789012345`.nothrow().quiet();
  expect(result.exitCode).toBe(0);
  expect(result.stdout.toString()).toContain("Validating IMEI: 123456789012345");
});
