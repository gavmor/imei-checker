export function sanitizeInput(input: string): string {
  return input.replace(/\D/g, "");
}

export function validateLuhn(input: string): boolean {
  if (input.length === 0) return false;
  let sum = 0;
  let double = false;
  for (let i = input.length - 1; i >= 0; i--) {
    let digit = parseInt(input.charAt(i), 10);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return sum % 10 === 0;
}

export function computeCheckDigit(input: string): string {
  if (input.length === 0) return "";
  let sum = 0;
  let double = true;
  for (let i = input.length - 1; i >= 0; i--) {
    let digit = parseInt(input.charAt(i), 10);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return String((10 - (sum % 10)) % 10);
}
