import { getDeviceMakeAndModel } from "./gsma";
import { getBlocklistStatus } from "./ceir";
import type { Config } from "./config";

export interface LookupResult {
  imei: string;
  make: string;
  model: string;
  blocklistStatus: string;
}

export async function performLookup(imei: string, config: Config): Promise<LookupResult> {
  const [gsmaData, ceirData] = await Promise.all([
    getDeviceMakeAndModel(imei, config.GSMA_API_KEY),
    getBlocklistStatus(imei, config.CEIR_API_KEY)
  ]);

  return {
    imei,
    make: gsmaData.make,
    model: gsmaData.model,
    blocklistStatus: ceirData.status
  };
}
