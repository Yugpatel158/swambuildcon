const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[a-zA-Z\s.'-]+$/;
const CITY_REGEX = /^[a-zA-Z\s,.-]+$/;
const PHONE_CHARS_REGEX = /^[+\d\s()-]+$/;
const RERA_REGEX = /^[A-Za-z0-9][A-Za-z0-9/-]{4,39}$/;

function validateRequiredText(value, { label, min = 2, max = 120, pattern, patternMessage }) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return `${label} is required.`;
  if (trimmed.length < min) return `${label} must be at least ${min} characters.`;
  if (trimmed.length > max) return `${label} must be ${max} characters or less.`;
  if (pattern && !pattern.test(trimmed)) return patternMessage;
  return "";
}

function validateOptionalText(value, { label, min = 5, max = 1000 }) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "";
  if (trimmed.length < min) return `${label} must be at least ${min} characters if provided.`;
  if (trimmed.length > max) return `${label} must be ${max} characters or less.`;
  return "";
}

export function validateEmail(value) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "Email address is required.";
  if (trimmed.length > 120) return "Email address must be 120 characters or less.";
  if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address (e.g. name@domain.com).";
  return "";
}

export function validatePhone(value) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "Phone number is required.";
  if (!PHONE_CHARS_REGEX.test(trimmed)) {
    return "Phone number can only contain digits, spaces, +, -, and parentheses.";
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid 10 to 15 digit phone number.";
  }
  if (/^(\d)\1+$/.test(digits)) {
    return "Please enter a valid phone number.";
  }
  return "";
}

export function validateContactField(name, value) {
  switch (name) {
    case "name":
      return validateRequiredText(value, {
        label: "Full name",
        min: 2,
        max: 80,
        pattern: NAME_REGEX,
        patternMessage: "Full name can only contain letters, spaces, dots, apostrophes, and hyphens.",
      });
    case "email":
      return validateEmail(value);
    case "phone":
      return validatePhone(value);
    case "subject":
      return validateRequiredText(value, {
        label: "Subject",
        min: 3,
        max: 120,
      });
    case "message":
      return validateOptionalText(value, {
        label: "Message",
        min: 5,
        max: 1000,
      });
    default:
      return "";
  }
}

export function validateContactForm(formData) {
  const fields = ["name", "email", "phone", "subject", "message"];
  const errors = {};
  for (const field of fields) {
    const err = validateContactField(field, formData[field]);
    if (err) errors[field] = err;
  }
  return { errors, isValid: Object.keys(errors).length === 0 };
}

export const PARTNER_EXPERIENCE_OPTIONS = [
  "Under 1 year",
  "1-3 years",
  "3-5 years",
  "5+ years",
];

export function validatePartnerField(name, value) {
  switch (name) {
    case "name":
      return validateRequiredText(value, {
        label: "Full name",
        min: 2,
        max: 80,
        pattern: NAME_REGEX,
        patternMessage: "Full name can only contain letters, spaces, dots, apostrophes, and hyphens.",
      });
    case "firmName":
      return validateRequiredText(value, {
        label: "Firm / agency name",
        min: 2,
        max: 120,
      });
    case "email":
      return validateEmail(value);
    case "phone":
      return validatePhone(value);
    case "reraNumber": {
      const baseErr = validateRequiredText(value, {
        label: "RERA number",
        min: 5,
        max: 40,
        pattern: RERA_REGEX,
        patternMessage: "Use letters, numbers, '/' or '-' (e.g. PR/GJ/AHMEDABAD/12345).",
      });
      if (baseErr) return baseErr;
      if (!/\d/.test(value)) return "RERA number must include at least one digit.";
      return "";
    }
    case "city":
      return validateRequiredText(value, {
        label: "City / operating region",
        min: 2,
        max: 80,
        pattern: CITY_REGEX,
        patternMessage: "City can only contain letters, spaces, commas, dots, and hyphens.",
      });
    case "experience":
      if (!value) return "Please select your experience in realty.";
      if (!PARTNER_EXPERIENCE_OPTIONS.includes(value)) {
        return "Please select a valid experience range.";
      }
      return "";
    case "message":
      return validateOptionalText(value, {
        label: "Additional notes",
        min: 5,
        max: 1000,
      });
    default:
      return "";
  }
}

export function validatePartnerForm(formData) {
  const fields = [
    "name",
    "firmName",
    "email",
    "phone",
    "reraNumber",
    "city",
    "experience",
    "message",
  ];
  const errors = {};
  for (const field of fields) {
    const err = validatePartnerField(field, formData[field]);
    if (err) errors[field] = err;
  }
  return { errors, isValid: Object.keys(errors).length === 0 };
}
