import { ImageSourcePropType } from 'react-native';
import { CardType } from '../types';

// Default background gradient colors for different card types
export const DEFAULT_CARD_GRADIENTS: Record<CardType, string[]> = {
  visa: ['#1A1F71', '#4A90E2'],
  mastercard: ['#EB001B', '#F79E1B'],
  amex: ['#006FCF', '#00A8E8'],
  discover: ['#FF6000', '#FF8C00'],
  jcb: ['#003B7C', '#0066CC'],
  diners: ['#0079BE', '#00A8E8'],
  unionpay: ['#E21836', '#FF6B6B'],
  unknown: ['#2C3E50', '#34495E'],
};

// Company logo SVG paths (we'll use these to create simple logo components)
export const COMPANY_LOGO_PATHS: Record<CardType, string> = {
  visa: 'M45.5,12.5h-9.1c-1.1,0-2.1,0.6-2.6,1.6L25.5,27.5l-8.3-13.4c-0.5-1-1.5-1.6-2.6-1.6H5.5c-0.8,0-1.3,0.9-0.9,1.6L20.5,35.5c0.4,0.6,1.2,0.6,1.6,0l15.9-21.4C38.2,13.4,37.7,12.5,36.9,12.5z',
  mastercard:
    'M30,12.5c-4.1,0-7.5,3.4-7.5,7.5s3.4,7.5,7.5,7.5s7.5-3.4,7.5-7.5S34.1,12.5,30,12.5z M30,25c-2.8,0-5-2.2-5-5s2.2-5,5-5s5,2.2,5,5S32.8,25,30,25z',
  amex: 'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
  discover:
    'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
  jcb: 'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
  diners:
    'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
  unionpay:
    'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
  unknown:
    'M12.5,12.5h25v15h-25V12.5z M15,15v10h20V15H15z M17.5,17.5h15v5h-15V17.5z',
};

// Company logo colors
export const COMPANY_LOGO_COLORS: Record<CardType, string> = {
  visa: '#FFFFFF',
  mastercard: '#FFFFFF',
  amex: '#FFFFFF',
  discover: '#FFFFFF',
  jcb: '#FFFFFF',
  diners: '#FFFFFF',
  unionpay: '#FFFFFF',
  unknown: '#FFFFFF',
};

// Default background pattern data (base64 encoded simple pattern)
export const DEFAULT_BACKGROUND_PATTERN =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE5MCIgdmlld0JveD0iMCAwIDMwMCAxOTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMTkwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxQTFGNzEiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNEE5MEUyIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+';

/**
 * Gets the default gradient colors for a card type
 * @param cardType - The card type
 * @returns Array of gradient colors
 */
export const getDefaultGradient = (cardType: CardType): string[] => {
  return DEFAULT_CARD_GRADIENTS[cardType] || DEFAULT_CARD_GRADIENTS.unknown;
};

/**
 * Gets the company logo path for a card type
 * @param cardType - The card type
 * @returns SVG path string
 */
export const getCompanyLogoPath = (cardType: CardType): string => {
  return COMPANY_LOGO_PATHS[cardType] || COMPANY_LOGO_PATHS.unknown;
};

/**
 * Gets the company logo color for a card type
 * @param cardType - The card type
 * @returns Color string
 */
export const getCompanyLogoColor = (cardType: CardType): string => {
  return COMPANY_LOGO_COLORS[cardType] || COMPANY_LOGO_COLORS.unknown;
};

/**
 * Creates a gradient background style for a card
 * @param cardType - The card type
 * @returns Style object with gradient background
 */
export const createGradientBackground = (cardType: CardType) => {
  const colors = getDefaultGradient(cardType);
  return {
    background: `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 100%)`,
  };
};

/**
 * Gets the default background image source
 * @returns Default background image source
 */
export const getDefaultBackgroundImage = (): ImageSourcePropType => {
  return { uri: DEFAULT_BACKGROUND_PATTERN };
};
