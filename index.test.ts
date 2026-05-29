import { test, expect } from "bun:test";
import { $ } from "bun";

test("running without arguments displays help", async () => {
  const result = await $`bun run index.ts`.nothrow().quiet();
  const output = result.stdout.toString() + result.stderr.toString();
  expect(output).toContain("USAGE:");
});
