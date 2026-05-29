import { Crust, CrustError } from "@crustjs/core";
import { helpPlugin } from "@crustjs/plugins";
import { validateLuhn, sanitizeInput, computeCheckDigit } from "./src/utils/luhn.ts";
import { loadConfig } from "./config";
import { performLookup } from "./lookup";
import { readFileSync } from "fs";
import { AggregatorPipeline } from "./lib/pipeline";
import { CheckMENDClient } from "./lib/checkmend";
import { processBatch } from "./lib/batch";
import { printHumanTui } from "./src/utils/tui.ts";

const errorPlugin = {
  name: "error-formatter",
  middleware: async (ctx: any, next: any) => {
    const isHuman = process.argv.includes("--human") || process.argv.includes("-h");
    try {
      await next();
    } catch (err: any) {
      if (isHuman) {
        const p = await import("@clack/prompts");
        p.cancel(`Error: ${err.message || String(err)}`);
        process.exit(1);
      } else {
        console.error(JSON.stringify({ error: err.message || String(err), code: err.code || "UNKNOWN" }));
        process.exit(1);
      }
    }
  }
};


const validateCmd = new Crust("validate")
  .meta({ description: "Offline validation for IMEI" })
  .flags({
    imei: { type: "string", description: "IMEI number", required: true },
    human: { type: "boolean", description: "Human-readable TUI output", default: false }
  })
  .run((ctx: any) => {
    const { flags } = ctx;
    let imei = sanitizeInput(flags.imei);
    let valid = false;
    let type = "UNKNOWN";

    if (imei.length === 14) {
      imei += computeCheckDigit(imei);
      valid = true;
      type = "IMEI";
    } else {
      valid = validateLuhn(imei);
      if (valid) {
        if (imei.length === 15) type = "IMEI";
        else if (imei.length === 16) type = "IMEISV";
      }
    }

    const result = { valid, imei, type };
    const isHuman = process.argv.includes("--human");
    if (isHuman) {
      printHumanTui(result);
    } else {
      console.log(JSON.stringify(result));
    }
  });

const lookupCmd = new Crust("lookup")
  .meta({ description: "Lookup IMEI against GSMA and CEIR databases" })
  .flags({
    imei: { type: "string", description: "IMEI number", required: true }
  })
  .run(async ({ flags }) => {
    const config = loadConfig();
    const result = await performLookup(flags.imei, config);
    const isHuman = process.argv.includes("--human");
    if (isHuman) {
      printLookupTui(result);
    } else {
      console.log(JSON.stringify(result, null, 2));
    }
  });

const checkCmd = new Crust("check")
  .meta({ description: "Check IMEI against commercial aggregators" })
  .flags({
    imei: { type: "string", description: "Single IMEI number" },
    file: { type: "string", description: "Path to CSV file containing IMEIs" },
  })
  .run(async ({ flags }) => {
    if (!flags.imei && !flags.file) {
      console.error("Either --imei or --file must be provided");
      process.exit(1);
    }
    
    const apiKey = process.env.CHECKMEND_API_KEY || "";
    const bu = process.env.CHECKMEND_BU || "BU-DEFAULT";
    const store = process.env.CHECKMEND_STORE || "STORE-DEFAULT";
    
    if (!apiKey) {
      console.error("CHECKMEND_API_KEY environment variable is missing.");
      process.exit(1);
    }

    const client = new CheckMENDClient(apiKey, bu, store);
    const pipeline = new AggregatorPipeline(client);

    let imeis: string[] = [];
    if (flags.imei) {
      imeis.push(flags.imei);
    } else if (flags.file) {
      const content = readFileSync(flags.file, "utf8");
      imeis = content.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    }

    const isHuman = process.argv.includes("--human");
    const results = await processBatch(pipeline, imeis, isHuman);
    if (!isHuman) {
      console.log(JSON.stringify(results, null, 2));
    }
  });

const app = new Crust("imei-checker")
  .meta({ description: "Fast, programmatic CLI tool for IMEI validation" })
  .flags({
    human: { type: "boolean", description: "Human-readable TUI output", default: false }
  })
  .use(errorPlugin)
  .use(helpPlugin())
  .command(validateCmd)
  .command(lookupCmd)
  .command(checkCmd);

app.execute();