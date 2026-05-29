import { Crust, CrustError } from "@crustjs/core";
import { helpPlugin } from "@crustjs/plugins";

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
    console.log(`Validating IMEI: ${flags.imei}`);
  });

const app = new Crust("imei-checker")
  .meta({ description: "Fast, programmatic CLI tool for IMEI validation" })
  .use(errorPlugin)
  .use(helpPlugin())
  .command(validateCmd);

app.execute();