import { test, expect } from "bun:test";
import { $ } from "bun";

test("running without arguments displays help", async () => {
  const result = await $`bun run index.ts`.nothrow().quiet();
  const output = result.stdout.toString() + result.stderr.toString();
  expect(output).toContain("USAGE:");
});

test("lookup command prints JSON when keys are missing", async () => {
  const result = await $`bun run index.ts lookup --imei 123456789012345`.nothrow().quiet();
  const output = result.stdout.toString() + result.stderr.toString();
  expect(output).toContain("GSMA_API_KEY");
});

test("check command requires imei or file", async () => {
  const result = await $`bun run index.ts check`.nothrow().quiet();
  const output = result.stdout.toString() + result.stderr.toString();
  expect(output).toContain("Either --imei or --file must be provided");
});
