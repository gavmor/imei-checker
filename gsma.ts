import { z } from "zod";

const GsmaResponseSchema = z.object({
  make: z.string(),
  model: z.string(),
});

export type GsmaResponse = z.infer<typeof GsmaResponseSchema>;

export async function getDeviceMakeAndModel(imei: string, apiKey: string): Promise<GsmaResponse> {
  const response = await fetch("https://api.camaraproject.org/device-identifier/v1/retrieve-type", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      device: {
        imei: imei
      }
    })
  });

  if (!response.ok) {
    throw new Error(`GSMA API error: ${response.status}`);
  }

  const data = await response.json();
  return GsmaResponseSchema.parse(data);
}
