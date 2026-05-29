import { Aggregator, CheckMENDResponse } from "./aggregator";

export class AggregatorPipeline {
  private aggregators: Aggregator[];

  constructor(...aggregators: Aggregator[]) {
    this.aggregators = aggregators;
  }

  private isValidLuhn(imei: string): boolean {
    const digits = imei.replace(/\D/g, "");
    if (digits.length < 14 || digits.length > 16) return false;

    let sum = 0;
    let shouldDouble = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits.charAt(i), 10);

      if (shouldDouble) {
        if ((digit *= 2) > 9) digit -= 9;
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
  }

  async query(imei: string): Promise<CheckMENDResponse> {
    if (!this.isValidLuhn(imei)) {
      throw new Error("Invalid IMEI: Failed Luhn Check");
    }

    // For now, just query the first aggregator (CheckMEND)
    // The architecture supports merging in the future
    const aggregator = this.aggregators[0];
    const result = await aggregator.query(imei);
    if (!result) {
      throw new Error("No data found from aggregators");
    }
    return result;
  }
}
