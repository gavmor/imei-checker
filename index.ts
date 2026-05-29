import { Crust, CrustError } from "@crustjs/core";
import { helpPlugin } from "@crustjs/plugins";
import { validateLuhn, sanitizeInput, computeCheckDigit } from "./src/utils/luhn.ts";
import { loadConfig } from "./config";
import { performLookup } from "./lookup";

const errorPlugin = {
  name: "error-formatter",
  middleware: async (ctx: any, next: any) => {
    try {
      await next();
    } catch (err: any) {
      console.error(JSON.stringify({ error: err.message || String(err), code: err.code || "UNKNOWN" }));
      process.exit(1);
    }
  }
};

const validateCmd = new Crust("validate")
  .meta({ description: "Offline validation for IMEI" })
  .flags({
    imei: { type: "string", description: "IMEI number", required: true }
  })
  .run(({ flags }) => {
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

    console.log(JSON.stringify({ valid, imei, type }));
  });

const lookupCmd = new Crust("lookup")
  .meta({ description: "Lookup IMEI against GSMA and CEIR databases" })
  .flags({
    imei: { type: "string", description: "IMEI number", required: true }
  })
  .run(async ({ flags }) => {
    const config = loadConfig();
    const result = await performLookup(flags.imei, config);
    console.log(JSON.stringify(result, null, 2));
  });

const app = new Crust("imei-checker")
  .meta({ description: "Fast, programmatic CLI tool for IMEI validation" })
  .use(errorPlugin)
  .use(helpPlugin())
  .command(validateCmd)
  .command(lookupCmd);

app.execute();