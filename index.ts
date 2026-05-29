import { Crust, CrustError } from "@crustjs/core";
import { helpPlugin } from "@crustjs/plugins";
import { validateLuhn, sanitizeInput, computeCheckDigit } from "./src/utils/luhn.ts";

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

const app = new Crust("imei-checker")
  .meta({ description: "Fast, programmatic CLI tool for IMEI validation" })
  .use(errorPlugin)
  .use(helpPlugin())
  .command(validateCmd);

app.execute();