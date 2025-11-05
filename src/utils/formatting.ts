import { CardType } from '../types';
import { getCardTypeConfig } from './cardTypes';

/**
 * Formats a card number based on the card type
 * @param number - The card number to format
 * @param cardType - The card type
 * @returns The formatted card number
 */
export const formatCardNumber = (
  number: string,
  cardType: CardType
): string => {
  const cleanNumber = number.replace(/\s/g, '');
  const config = getCardTypeConfig(cardType);

  if (!config) {
    // Default formatting for unknown card types
    return cleanNumber.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  // Apply card type specific formatting
  switch (cardType) {
    case 'amex':
      // American Express: XXXX XXXXXX XXXXX
      return cleanNumber.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3');

    case 'diners':
      // Diners Club: XXXX XXXXXX XXXX
      return cleanNumber.replace(/(\d{4})(\d{6})(\d{4})/, '$1 $2 $3');

    default:
      // Most cards: XXXX XXXX XXXX XXXX
      return cleanNumber.replace(/(\d{4})(?=\d)/g, '$1 ');
  }
};

/**
 * Formats an expiry date as MM/YY
 * @param expiry - The expiry date to format
 * @returns The formatted expiry date
 */
export const formatExpiry = (expiry: string): string => {
  const cleanExpiry = expiry.replace(/\D/g, '');

  if (cleanExpiry.length >= 2) {
    return cleanExpiry.substring(0, 2) + '/' + cleanExpiry.substring(2, 4);
  }

  return cleanExpiry;
};

/**
 * Formats a CVC code (no special formatting needed)
 * @param cvc - The CVC code to format
 * @returns The formatted CVC code
 */
export const formatCVC = (cvc: string): string => {
  return cvc.replace(/\D/g, '');
};

/**
 * Formats a cardholder name (capitalize first letter of each word)
 * @param name - The cardholder name to format
 * @returns The formatted cardholder name
 */
export const formatCardholderName = (name: string): string => {
  return name
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Formats a ZIP/postal code (uppercase and remove extra spaces)
 * @param zipCode - The ZIP code to format
 * @returns The formatted ZIP code
 */
export const formatZipCode = (zipCode: string): string => {
  return zipCode.toUpperCase().replace(/\s+/g, ' ').trim();
};

/**
 * Removes formatting from a card number
 * @param number - The formatted card number
 * @returns The unformatted card number
 */
export const unformatCardNumber = (number: string): string => {
  return number.replace(/\s/g, '');
};

/**
 * Removes formatting from an expiry date
 * @param expiry - The formatted expiry date
 * @returns The unformatted expiry date
 */
export const unformatExpiry = (expiry: string): string => {
  return expiry.replace(/\D/g, '');
};

/**
 * Removes formatting from a CVC code
 * @param cvc - The formatted CVC code
 * @returns The unformatted CVC code
 */
export const unformatCVC = (cvc: string): string => {
  return cvc.replace(/\D/g, '');
};

/**
 * Masks a card number for display (shows only last 4 digits)
 * @param number - The card number to mask
 * @param visibleDigits - Number of digits to show at the end (default: 4)
 * @returns The masked card number
 */
export const maskCardNumber = (
  number: string,
  visibleDigits: number = 4
): string => {
  const cleanNumber = unformatCardNumber(number);

  if (cleanNumber.length <= visibleDigits) {
    return cleanNumber;
  }

  const maskedLength = cleanNumber.length - visibleDigits;
  const masked = '*'.repeat(maskedLength);
  const visible = cleanNumber.slice(-visibleDigits);

  return masked + visible;
};

/**
 * Masks a CVC code for display
 * @param cvc - The CVC code to mask
 * @returns The masked CVC code
 */
export const maskCVC = (cvc: string): string => {
  return '*'.repeat(cvc.length);
};

/**
 * Formats a card number for display with masking
 * @param number - The card number to format
 * @param cardType - The card type
 * @param visibleDigits - Number of digits to show at the end (default: 4)
 * @returns The formatted and masked card number
 */
export const formatMaskedCardNumber = (
  number: string,
  cardType: CardType,
  visibleDigits: number = 4
): string => {
  const masked = maskCardNumber(number, visibleDigits);
  return formatCardNumber(masked, cardType);
};

/**
 * Truncates a cardholder name if it's too long
 * @param name - The cardholder name
 * @param maxLength - Maximum length (default: 20)
 * @returns The truncated name
 */
export const truncateCardholderName = (
  name: string,
  maxLength: number = 20
): string => {
  if (name.length <= maxLength) {
    return name;
  }

  return name.substring(0, maxLength - 3) + '...';
};

/**
 * Formats a card number for input (handles backspace and typing)
 * @param number - The current card number
 * @param newChar - The new character being added
 * @param cardType - The card type
 * @returns The formatted card number
 */
export const formatCardNumberInput = (
  number: string,
  newChar: string,
  cardType: CardType
): string => {
  // Remove all non-digit characters
  const cleanNumber = (number + newChar).replace(/\D/g, '');

  // Limit length based on card type
  const config = getCardTypeConfig(cardType);
  const maxLength = config ? Math.max(...config.length) : 19;

  const limitedNumber = cleanNumber.substring(0, maxLength);

  return formatCardNumber(limitedNumber, cardType);
};

/**
 * Formats an expiry date for input (handles backspace and typing)
 * @param expiry - The current expiry date
 * @param newChar - The new character being added
 * @returns The formatted expiry date
 */
export const formatExpiryInput = (expiry: string, newChar: string): string => {
  // Remove all non-digit characters
  const cleanExpiry = (expiry + newChar).replace(/\D/g, '');

  // Limit to 4 digits
  const limitedExpiry = cleanExpiry.substring(0, 4);

  return formatExpiry(limitedExpiry);
};

/**
 * Formats a CVC for input (handles backspace and typing)
 * @param cvc - The current CVC
 * @param newChar - The new character being added
 * @param cardType - The card type
 * @returns The formatted CVC
 */
export const formatCVCInput = (
  cvc: string,
  newChar: string,
  cardType: CardType
): string => {
  // Remove all non-digit characters
  const cleanCVC = (cvc + newChar).replace(/\D/g, '');

  // Limit length based on card type
  const config = getCardTypeConfig(cardType);
  const maxLength = config ? config.cvcLength : 3;

  return cleanCVC.substring(0, maxLength);
};
