import { z } from "zod";

const CeirResponseSchema = z.object({
  status: z.string(),
});

export type CeirResponse = z.infer<typeof CeirResponseSchema>;

export async function getBlocklistStatus(imei: string, apiKey: string): Promise<CeirResponse> {
  const response = await fetch(`https://api.checkmend.com/v1/status?imei=${imei}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Accept": "application/json",
    }
  });

  if (!response.ok) {
    throw new Error(`CEIR API error: ${response.status}`);
  }

  const data = await response.json();
  return CeirResponseSchema.parse(data);
}
