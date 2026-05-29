import { test, expect } from "bun:test";
import { $ } from "bun";

test("validate command requires --imei flag", async () => {
  const result = await $`bun run index.ts validate`.nothrow().quiet();
  expect(result.exitCode).not.toBe(0);
});

test("validate command validates correct 15-digit IMEI", async () => {
  const result = await $`bun run index.ts validate --imei 356606110903337`.nothrow().quiet();
  expect(result.exitCode).toBe(0);
  const data = JSON.parse(result.stdout.toString().trim());
  expect(data).toEqual({
    valid: true,
    imei: "356606110903337",
    type: "IMEI"
  });
});

test("validate command validates and computes 14-digit IMEI", async () => {
  const result = await $`bun run index.ts validate --imei 35660611090333`.nothrow().quiet();
  expect(result.exitCode).toBe(0);
  const data = JSON.parse(result.stdout.toString().trim());
  expect(data).toEqual({
    valid: true,
    imei: "356606110903337",
    type: "IMEI"
  });
});

test("validate command handles invalid IMEI", async () => {
  const result = await $`bun run index.ts validate --imei 356606110903338`.nothrow().quiet();
  expect(result.exitCode).toBe(0);
  const data = JSON.parse(result.stdout.toString().trim());
  expect(data).toEqual({
    valid: false,
    imei: "356606110903338",
    type: "UNKNOWN"
  });
});

test("validate command handles sanitization", async () => {
  const result = await $`bun run index.ts validate --imei "35-6606-110903-337"`.nothrow().quiet();
  expect(result.exitCode).toBe(0);
  const data = JSON.parse(result.stdout.toString().trim());
  expect(data).toEqual({
    valid: true,
    imei: "356606110903337",
    type: "IMEI"
  });
});
