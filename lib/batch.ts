import { AggregatorPipeline } from "./pipeline";
import { CheckMENDResponse } from "./aggregator";
import ora from "ora";
import pc from "picocolors";

export interface BatchResult {
  imei: string;
  success: boolean;
  data?: CheckMENDResponse;
  error?: string;
}

export async function processBatch(pipeline: AggregatorPipeline, imeis: string[], isHuman: boolean = false): Promise<BatchResult[]> {
  const results: BatchResult[] = [];
  
  for (const imei of imeis) {
    const spinner = isHuman ? ora(`Processing IMEI: ${imei}`).start() : null;
    try {
      const data = await pipeline.query(imei);
      results.push({ imei, success: true, data });
      
      if (spinner) {
        const statusText = data.blocked ? pc.red("BLOCKED") : pc.green("CLEAN");
        spinner.succeed(`IMEI ${imei}: ${statusText} - ${data.make} ${data.model}`);
      }
    } catch (error: any) {
      results.push({ imei, success: false, error: error.message });
      if (spinner) {
        spinner.fail(`IMEI ${imei}: ${pc.red("ERROR")} - ${error.message}`);
      }
    }
  }

  return results;
}
