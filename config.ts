import { z } from "zod";

const configSchema = z.object({
  GSMA_API_KEY: z.string().min(1, "GSMA_API_KEY is required"),
  CEIR_API_KEY: z.string().min(1, "CEIR_API_KEY is required"),
});

export type Config = z.infer<typeof configSchema>;

export function loadConfig(): Config {
  return configSchema.parse({
    GSMA_API_KEY: process.env.GSMA_API_KEY,
    CEIR_API_KEY: process.env.CEIR_API_KEY,
  });
}
