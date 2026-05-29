import * as p from "@clack/prompts";
import pc from "picocolors";

export function printHumanTui(data: any) {
  p.intro(pc.bgCyan(pc.black(" IMEI Checker ")));

  if (data.valid) {
    p.note(
      `${pc.green("Valid")} ${data.type}\nIMEI: ${pc.bold(data.imei)}`,
      pc.green("✅ Success")
    );
  } else {
    p.note(
      `${pc.red("Invalid")} IMEI\nIMEI: ${pc.bold(data.imei)}`,
      pc.red("❌ Error")
    );
  }

  p.outro(pc.gray("Finished."));
}

export function printLookupTui(data: any) {
  p.intro(pc.bgCyan(pc.black(" GSMA & CEIR Lookup ")));
  p.note(
    `Make: ${pc.bold(data.make)}\nModel: ${pc.bold(data.model)}\nStatus: ${data.blocklistStatus === 'CLEAN' ? pc.green('CLEAN') : pc.red(data.blocklistStatus)}`,
    pc.blue("ℹ️ Device Info")
  );
  p.outro(pc.gray("Finished."));
}
