export interface PhoneCountry {
  iso2: string;
  name: string;
  dialCode: string;
  minDigits: number;
  maxDigits: number;
  pattern?: RegExp;
  example: string;
}

export const DEFAULT_COUNTRY_ISO2 = "in";

export const PHONE_COUNTRIES: PhoneCountry[] = [
  { iso2: "af", name: "Afghanistan", dialCode: "+93", minDigits: 9, maxDigits: 9, example: "701234567" },
  { iso2: "ax", name: "Åland Islands", dialCode: "+358", minDigits: 6, maxDigits: 12, example: "401234567" },
  { iso2: "al", name: "Albania", dialCode: "+355", minDigits: 9, maxDigits: 9, example: "672123456" },
  { iso2: "dz", name: "Algeria", dialCode: "+213", minDigits: 9, maxDigits: 9, example: "551234567" },
  { iso2: "as", name: "American Samoa", dialCode: "+1", minDigits: 10, maxDigits: 10, example: "6847331234" },
  { iso2: "au", name: "Australia", dialCode: "+61", minDigits: 9, maxDigits: 9, pattern: /^4\d{8}$|^[2378]\d{8}$/, example: "412345678" },
  { iso2: "at", name: "Austria", dialCode: "+43", minDigits: 10, maxDigits: 11, example: "6641234567" },
  { iso2: "be", name: "Belgium", dialCode: "+32", minDigits: 9, maxDigits: 9, example: "470123456" },
  { iso2: "br", name: "Brazil", dialCode: "+55", minDigits: 10, maxDigits: 11, example: "11987654321" },
  { iso2: "ca", name: "Canada", dialCode: "+1", minDigits: 10, maxDigits: 10, pattern: /^[2-9]\d{2}[2-9]\d{6}$/, example: "4165550199" },
  { iso2: "fr", name: "France", dialCode: "+33", minDigits: 9, maxDigits: 9, pattern: /^[1-9]\d{8}$/, example: "612345678" },
  { iso2: "de", name: "Germany", dialCode: "+49", minDigits: 10, maxDigits: 11, example: "15123456789" },
  { iso2: "in", name: "India", dialCode: "+91", minDigits: 10, maxDigits: 10, pattern: /^[6-9]\d{9}$/, example: "9876543210" },
  { iso2: "id", name: "Indonesia", dialCode: "+62", minDigits: 9, maxDigits: 12, example: "81234567890" },
  { iso2: "ie", name: "Ireland", dialCode: "+353", minDigits: 9, maxDigits: 9, example: "851234567" },
  { iso2: "it", name: "Italy", dialCode: "+39", minDigits: 9, maxDigits: 10, example: "3123456789" },
  { iso2: "jp", name: "Japan", dialCode: "+81", minDigits: 10, maxDigits: 10, example: "9012345678" },
  { iso2: "mx", name: "Mexico", dialCode: "+52", minDigits: 10, maxDigits: 10, example: "5512345678" },
  { iso2: "nl", name: "Netherlands", dialCode: "+31", minDigits: 9, maxDigits: 9, example: "612345678" },
  { iso2: "pl", name: "Poland", dialCode: "+48", minDigits: 9, maxDigits: 9, example: "512345678" },
  { iso2: "sa", name: "Saudi Arabia", dialCode: "+966", minDigits: 9, maxDigits: 9, pattern: /^5\d{8}$/, example: "512345678" },
  { iso2: "sg", name: "Singapore", dialCode: "+65", minDigits: 8, maxDigits: 8, pattern: /^[689]\d{7}$/, example: "81234567" },
  { iso2: "kr", name: "South Korea", dialCode: "+82", minDigits: 9, maxDigits: 10, example: "1023456789" },
  { iso2: "es", name: "Spain", dialCode: "+34", minDigits: 9, maxDigits: 9, example: "612345678" },
  { iso2: "se", name: "Sweden", dialCode: "+46", minDigits: 9, maxDigits: 9, example: "701234567" },
  { iso2: "ch", name: "Switzerland", dialCode: "+41", minDigits: 9, maxDigits: 9, example: "781234567" },
  { iso2: "th", name: "Thailand", dialCode: "+66", minDigits: 9, maxDigits: 9, example: "812345678" },
  { iso2: "tr", name: "Turkey", dialCode: "+90", minDigits: 10, maxDigits: 10, example: "5012345678" },
  { iso2: "ae", name: "United Arab Emirates", dialCode: "+971", minDigits: 9, maxDigits: 9, pattern: /^5\d{8}$|^[2-9]\d{7,8}$/, example: "501234567" },
  { iso2: "gb", name: "United Kingdom", dialCode: "+44", minDigits: 10, maxDigits: 11, pattern: /^0?\d{10}$/, example: "7911123456" },
  { iso2: "us", name: "United States", dialCode: "+1", minDigits: 10, maxDigits: 10, pattern: /^[2-9]\d{2}[2-9]\d{6}$/, example: "4155550132" },
];

export function validatePhoneForCountry(
  rawValue: string,
  country: PhoneCountry,
): { valid: boolean; error?: string; e164?: string } {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { valid: false, error: `Please enter a valid ${country.name} phone number.` };
  }

  let digits = trimmed.replace(/\D/g, "");
  const dialDigits = country.dialCode.replace(/\D/g, "");

  if (trimmed.startsWith("+") && digits.startsWith(dialDigits)) {
    digits = digits.slice(dialDigits.length);
  } else if (digits.length > country.maxDigits && digits.startsWith(dialDigits)) {
    digits = digits.slice(dialDigits.length);
  }

  if (digits.length < country.minDigits || digits.length > country.maxDigits) {
    const expected =
      country.minDigits === country.maxDigits
        ? `${country.minDigits} digits`
        : `${country.minDigits}-${country.maxDigits} digits`;
    return {
      valid: false,
      error: `Invalid ${country.name} (${country.dialCode}) number: expected ${expected} (e.g. ${country.example}).`,
    };
  }

  if (country.pattern && !country.pattern.test(digits)) {
    return {
      valid: false,
      error: `Invalid ${country.name} (${country.dialCode}) phone format (e.g. ${country.example}).`,
    };
  }

  return {
    valid: true,
    e164: `${country.dialCode}${digits}`,
  };
}
