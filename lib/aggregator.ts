import { z } from "zod";

export const CheckMENDSchema = z.object({
  make: z.string().max(50),
  model: z.string(),
  blocked: z.boolean(),
  blocklist: z.array(z.record(z.unknown())),
  stolen: z.array(z.record(z.unknown())),
  claimdate: z.string().regex(/^\d{4}-\d{2}-\d{2} 00:00:00$/),
  insurer: z.string(),
});

export type CheckMENDResponse = z.infer<typeof CheckMENDSchema>;

export interface Aggregator {
  query(imei: string): Promise<CheckMENDResponse | null>;
}
