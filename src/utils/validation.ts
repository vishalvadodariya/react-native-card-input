import { CardType, ValidationResult, CreditCardData } from '../types';
import {
  detectCardType,
  getCardTypeConfig,
  supportsLuhn,
  getCVCLength,
} from './cardTypes';

/**
 * Validates a credit card number using the Luhn algorithm
 * @param number - The card number to validate
 * @returns True if the card number is valid
 */
export const validateCardNumber = (number: string): boolean => {
  const cleanNumber = number.replace(/\s/g, '');

  // Check if the number contains only digits
  if (!/^\d+$/.test(cleanNumber)) {
    return false;
  }

  // Check if the number is too short or too long
  if (cleanNumber.length < 13 || cleanNumber.length > 19) {
    return false;
  }

  // Apply Luhn algorithm
  let sum = 0;
  let isEven = false;

  // Process digits from right to left
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

/**
 * Validates a card number for a specific card type
 * @param number - The card number to validate
 * @param cardType - The expected card type
 * @returns True if the card number is valid for the card type
 */
export const validateCardNumberForType = (
  number: string,
  cardType: CardType
): boolean => {
  const cleanNumber = number.replace(/\s/g, '');
  const config = getCardTypeConfig(cardType);

  if (!config) {
    return false;
  }

  // Check if the number matches the card type pattern
  if (!config.pattern.test(cleanNumber)) {
    return false;
  }

  // Check if the length is valid for the card type
  if (!config.length.includes(cleanNumber.length)) {
    return false;
  }

  // Apply Luhn validation if supported
  if (config.luhn && !validateCardNumber(cleanNumber)) {
    return false;
  }

  return true;
};

/**
 * Validates an expiry date
 * @param expiry - The expiry date in MM/YY format
 * @returns True if the expiry date is valid
 */
export const validateExpiry = (expiry: string): boolean => {
  if (!expiry || expiry.length !== 5) {
    return false;
  }

  const [month, year] = expiry.split('/');

  if (!month || !year) {
    return false;
  }

  const monthNum = parseInt(month, 10);
  const yearNum = parseInt(year, 10);

  // Check if month is valid (01-12)
  if (monthNum < 1 || monthNum > 12) {
    return false;
  }

  // Check if year is valid (current year or later)
  const currentYear = new Date().getFullYear() % 100;
  const currentMonth = new Date().getMonth() + 1;

  if (yearNum < currentYear) {
    return false;
  }

  // If it's the current year, check if the month hasn't passed
  if (yearNum === currentYear && monthNum < currentMonth) {
    return false;
  }

  return true;
};

/**
 * Validates a CVC/CVV code
 * @param cvc - The CVC code
 * @param cardType - The card type
 * @returns True if the CVC is valid
 */
export const validateCVC = (cvc: string, cardType: CardType): boolean => {
  if (!cvc) {
    return false;
  }

  const expectedLength = getCVCLength(cardType);

  // Check if the CVC contains only digits
  if (!/^\d+$/.test(cvc)) {
    return false;
  }

  // Check if the length is correct
  if (cvc.length !== expectedLength) {
    return false;
  }

  return true;
};

/**
 * Validates a cardholder name
 * @param name - The cardholder name
 * @returns True if the name is valid
 */
export const validateCardholderName = (name: string): boolean => {
  if (!name || name.trim().length === 0) {
    return false;
  }

  // Check if the name contains only letters, spaces, hyphens, and apostrophes
  if (!/^[a-zA-Z\s\-']+$/.test(name.trim())) {
    return false;
  }

  // Check if the name is at least 2 characters long
  if (name.trim().length < 2) {
    return false;
  }

  return true;
};

/**
 * Validates a ZIP/postal code
 * @param zipCode - The ZIP/postal code
 * @returns True if the ZIP code is valid
 */
export const validateZipCode = (zipCode: string): boolean => {
  if (!zipCode || zipCode.trim().length === 0) {
    return false;
  }

  // Check if the ZIP code contains only alphanumeric characters, spaces, and hyphens
  if (!/^[a-zA-Z0-9\s\-]+$/.test(zipCode.trim())) {
    return false;
  }

  // Check if the ZIP code is at least 3 characters long
  if (zipCode.trim().length < 3) {
    return false;
  }

  return true;
};

/**
 * Validates all credit card data
 * @param data - The credit card data to validate
 * @returns Validation result with errors
 */
export const validateCreditCardData = (
  data: CreditCardData
): ValidationResult => {
  const errors: ValidationResult['errors'] = {};
  let isValid = true;

  // Validate card number
  if (!data.number || data.number.trim().length === 0) {
    errors.number = 'Card number is required';
    isValid = false;
  } else {
    const cardType = detectCardType(data.number);
    if (cardType === 'unknown') {
      errors.number = 'Invalid card number';
      isValid = false;
    } else if (!validateCardNumberForType(data.number, cardType)) {
      errors.number = 'Invalid card number';
      isValid = false;
    }
  }

  // Validate expiry date
  if (!data.expiry || data.expiry.trim().length === 0) {
    errors.expiry = 'Expiry date is required';
    isValid = false;
  } else if (!validateExpiry(data.expiry)) {
    errors.expiry = 'Invalid expiry date';
    isValid = false;
  }

  // Validate CVC
  if (!data.cvc || data.cvc.trim().length === 0) {
    errors.cvc = 'CVC is required';
    isValid = false;
  } else {
    const cardType = detectCardType(data.number);
    if (!validateCVC(data.cvc, cardType)) {
      errors.cvc = 'Invalid CVC';
      isValid = false;
    }
  }

  // Validate cardholder name (optional)
  if (
    data.name &&
    data.name.trim().length > 0 &&
    !validateCardholderName(data.name)
  ) {
    errors.name = 'Invalid cardholder name';
    isValid = false;
  }

  // Validate ZIP code (optional)
  if (
    data.zipCode &&
    data.zipCode.trim().length > 0 &&
    !validateZipCode(data.zipCode)
  ) {
    errors.zipCode = 'Invalid ZIP code';
    isValid = false;
  }

  return {
    isValid,
    errors,
  };
};

/**
 * Validates a specific field
 * @param field - The field to validate
 * @param value - The value to validate
 * @param cardType - The card type (for CVC validation)
 * @returns Error message if invalid, undefined if valid
 */
export const validateField = (
  field: keyof CreditCardData,
  value: string,
  cardType?: CardType
): string | undefined => {
  switch (field) {
    case 'number':
      if (!value || value.trim().length === 0) {
        return 'Card number is required';
      }
      const detectedCardType = detectCardType(value);
      if (detectedCardType === 'unknown') {
        return 'Invalid card number';
      }
      if (!validateCardNumberForType(value, detectedCardType)) {
        return 'Invalid card number';
      }
      return undefined;

    case 'expiry':
      if (!value || value.trim().length === 0) {
        return 'Expiry date is required';
      }
      if (!validateExpiry(value)) {
        return 'Invalid expiry date';
      }
      return undefined;

    case 'cvc':
      if (!value || value.trim().length === 0) {
        return 'CVC is required';
      }
      if (!cardType) {
        return 'CVC validation requires card type';
      }
      if (!validateCVC(value, cardType)) {
        return 'Invalid CVC';
      }
      return undefined;

    case 'name':
      if (value && value.trim().length > 0 && !validateCardholderName(value)) {
        return 'Invalid cardholder name';
      }
      return undefined;

    case 'zipCode':
      if (value && value.trim().length > 0 && !validateZipCode(value)) {
        return 'Invalid ZIP code';
      }
      return undefined;

    default:
      return undefined;
  }
};
