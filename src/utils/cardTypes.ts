import { CardType, CardTypeConfig } from '../types';

// Card type configurations
export const CARD_TYPES: CardTypeConfig[] = [
  {
    type: 'visa',
    pattern: /^4/,
    format: /(\d{4})(\d{4})(\d{4})(\d{4})/,
    length: [13, 16, 19],
    cvcLength: 3,
    luhn: true,
    displayName: 'Visa',
    color: '#1A1F71',
  },
  {
    type: 'mastercard',
    pattern: /^5[1-5]|^2[2-7]/,
    format: /(\d{4})(\d{4})(\d{4})(\d{4})/,
    length: [16],
    cvcLength: 3,
    luhn: true,
    displayName: 'Mastercard',
    color: '#EB001B',
  },
  {
    type: 'amex',
    pattern: /^3[47]/,
    format: /(\d{4})(\d{6})(\d{5})/,
    length: [15],
    cvcLength: 4,
    luhn: true,
    displayName: 'American Express',
    color: '#006FCF',
  },
  {
    type: 'discover',
    pattern: /^6(?:011|5)/,
    format: /(\d{4})(\d{4})(\d{4})(\d{4})/,
    length: [16],
    cvcLength: 3,
    luhn: true,
    displayName: 'Discover',
    color: '#FF6000',
  },
  {
    type: 'jcb',
    pattern: /^35/,
    format: /(\d{4})(\d{4})(\d{4})(\d{4})/,
    length: [16],
    cvcLength: 3,
    luhn: true,
    displayName: 'JCB',
    color: '#003B7C',
  },
  {
    type: 'diners',
    pattern: /^3[0689]/,
    format: /(\d{4})(\d{6})(\d{4})/,
    length: [14],
    cvcLength: 3,
    luhn: true,
    displayName: 'Diners Club',
    color: '#0079BE',
  },
  {
    type: 'unionpay',
    pattern: /^62/,
    format: /(\d{4})(\d{4})(\d{4})(\d{4})/,
    length: [16, 17, 18, 19],
    cvcLength: 3,
    luhn: false,
    displayName: 'UnionPay',
    color: '#E21836',
  },
];

/**
 * Detects the card type based on the card number
 * @param number - The card number (can be formatted or unformatted)
 * @returns The detected card type or 'unknown'
 */
export const detectCardType = (number: string): CardType => {
  const cleanNumber = number.replace(/\s/g, '');

  for (const cardType of CARD_TYPES) {
    if (cardType.pattern.test(cleanNumber)) {
      return cardType.type;
    }
  }

  return 'unknown';
};

/**
 * Gets the card type configuration for a specific card type
 * @param type - The card type
 * @returns The card type configuration or null if not found
 */
export const getCardTypeConfig = (type: CardType): CardTypeConfig | null => {
  return CARD_TYPES.find(cardType => cardType.type === type) || null;
};

/**
 * Checks if a card number length is valid for the given card type
 * @param number - The card number
 * @param cardType - The card type
 * @returns True if the length is valid
 */
export const isValidCardLength = (
  number: string,
  cardType: CardType
): boolean => {
  const config = getCardTypeConfig(cardType);
  if (!config) return false;

  const cleanNumber = number.replace(/\s/g, '');
  return config.length.includes(cleanNumber.length);
};

/**
 * Gets the expected CVC length for a card type
 * @param cardType - The card type
 * @returns The expected CVC length
 */
export const getCVCLength = (cardType: CardType): number => {
  const config = getCardTypeConfig(cardType);
  return config?.cvcLength || 3;
};

/**
 * Checks if a card type supports Luhn validation
 * @param cardType - The card type
 * @returns True if Luhn validation is supported
 */
export const supportsLuhn = (cardType: CardType): boolean => {
  const config = getCardTypeConfig(cardType);
  return config?.luhn || false;
};

/**
 * Gets the display name for a card type
 * @param cardType - The card type
 * @returns The display name
 */
export const getCardTypeDisplayName = (cardType: CardType): string => {
  const config = getCardTypeConfig(cardType);
  return config?.displayName || 'Unknown';
};

/**
 * Gets the brand color for a card type
 * @param cardType - The card type
 * @returns The brand color
 */
export const getCardTypeColor = (cardType: CardType): string => {
  const config = getCardTypeConfig(cardType);
  return config?.color || '#000000';
};

/**
 * Gets all supported card types
 * @returns Array of all supported card types
 */
export const getSupportedCardTypes = (): CardType[] => {
  return CARD_TYPES.map(cardType => cardType.type);
};

/**
 * Checks if a card type is supported
 * @param cardType - The card type to check
 * @returns True if the card type is supported
 */
export const isSupportedCardType = (cardType: CardType): boolean => {
  return CARD_TYPES.some(config => config.type === cardType);
};
