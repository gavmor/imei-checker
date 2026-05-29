import { test, expect } from "bun:test";
import { $ } from "bun";

test("missing required flag outputs JSON error", async () => {
  const result = await $`bun run index.ts validate`.nothrow().quiet();
  expect(result.exitCode).toBe(1);
  
  const output = result.stderr.toString() + result.stdout.toString();
  expect(output).toContain('"error":');
  expect(output).toContain("Missing required flag");
});
