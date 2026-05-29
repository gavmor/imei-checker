import { CheckMENDSchema, CheckMENDResponse, Aggregator } from "./aggregator";

export class CheckMENDClient implements Aggregator {
  private apiKey: string;
  private businessUnit: string;
  private storeId: string;
  private baseUrl = "https://gapi99.checkmend.com";

  constructor(apiKey: string, businessUnit: string, storeId: string) {
    if (!apiKey) {
      throw new Error("API key is required");
    }
    this.apiKey = apiKey;
    this.businessUnit = businessUnit;
    this.storeId = storeId;
  }

  private getHeaders() {
    return {
      "Authorization": `Bearer ${this.apiKey}`,
      "X-Business-Unit": this.businessUnit,
      "X-Store-ID": this.storeId,
      "Content-Type": "application/json",
    };
  }

  private async fetchApi(endpoint: string, options?: RequestInit): Promise<Response> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options?.headers,
      },
    });

    if (response.status === 429) {
      throw new Error("Rate limit exceeded");
    }
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response;
  }

  async query(imei: string): Promise<CheckMENDResponse | null> {
    return this.queryDueDiligence(imei);
  }

  async queryDueDiligence(imei: string): Promise<CheckMENDResponse> {
    const response = await this.fetchApi(`/due-diligence?imei=${imei}`);
    const data = await response.json();
    return CheckMENDSchema.parse(data);
  }

  async queryClaimsCheck(imei: string): Promise<any> {
    const response = await this.fetchApi(`/claims-check?imei=${imei}`);
    return response.json();
  }

  async queryMakeAndModel(imei: string): Promise<any> {
    const response = await this.fetchApi(`/make-model?imei=${imei}`);
    return response.json();
  }

  async getCertificatePdf(imei: string): Promise<ArrayBuffer> {
    const response = await this.fetchApi(`/certificate?imei=${imei}`);
    return response.arrayBuffer();
  }

  async registerStatusChangeAlert(imei: string, webhookUrl: string): Promise<boolean> {
    const response = await this.fetchApi(`/alerts/status-change`, {
      method: "POST",
      body: JSON.stringify({ imei, webhookUrl }),
    });
    return response.ok;
  }
}
