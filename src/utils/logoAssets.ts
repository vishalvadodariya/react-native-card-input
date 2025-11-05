import { ImageSourcePropType } from 'react-native';
import { CardType } from '../types';

// Logo asset mappings - using require() for local assets
export const LOGO_ASSETS: { [key in CardType]?: ImageSourcePropType } = {
  visa: require('../assets/images/logos/visa_logo.png'),
  mastercard: require('../assets/images/logos/mastercard_logo.png'),
  amex: require('../assets/images/logos/amex_logo.png'),
  discover: require('../assets/images/logos/discover_logo.png'),
  jcb: require('../assets/images/logos/jcb_logo.jpeg'),
  diners: require('../assets/images/logos/diners_logo.png'),
  unionpay: require('../assets/images/logos/unionpay_logo.png'),
};

// Alternative logo sources (for when you want to use different logos)
export const ALTERNATIVE_LOGO_ASSETS: {
  [key in CardType]?: ImageSourcePropType;
} = {
  // You can add alternative logo sources here
  // visa: require('../assets/images/logos/visa_alt_logo.png'),
  // mastercard: require('../assets/images/logos/mastercard_alt_logo.png'),
};

/**
 * Gets the logo asset for a specific card type
 * @param cardType - The card type
 * @param useAlternative - Whether to use alternative logo
 * @returns Image source or undefined if not found
 */
export const getLogoAsset = (
  cardType: CardType,
  useAlternative = false
): ImageSourcePropType | undefined => {
  if (useAlternative) {
    return ALTERNATIVE_LOGO_ASSETS[cardType];
  }
  return LOGO_ASSETS[cardType];
};

/**
 * Checks if a logo asset exists for a card type
 * @param cardType - The card type
 * @param useAlternative - Whether to check alternative logo
 * @returns True if logo exists
 */
export const hasLogoAsset = (
  cardType: CardType,
  useAlternative = false
): boolean => {
  return getLogoAsset(cardType, useAlternative) !== undefined;
};

/**
 * Gets all available logo assets
 * @param useAlternative - Whether to get alternative logos
 * @returns Object with all available logo assets
 */
export const getAllLogoAssets = (
  useAlternative = false
): { [key in CardType]?: ImageSourcePropType } => {
  return useAlternative ? ALTERNATIVE_LOGO_ASSETS : LOGO_ASSETS;
};

/**
 * Logo specifications for reference
 */
export const LOGO_SPECIFICATIONS = {
  recommendedSize: {
    width: 60,
    height: 40,
  },
  aspectRatio: 1.5, // 3:2
  format: 'PNG',
  background: 'transparent',
  dpi: 72,
  maxFileSize: '50KB',
};

/**
 * Instructions for adding logos
 */
export const LOGO_SETUP_INSTRUCTIONS = `
To add company logos to your credit card package:

1. Download logos from the provided links
2. Resize them to 60x40 pixels (3:2 aspect ratio)
3. Save as PNG with transparent background
4. Place them in: src/assets/images/logos/
5. Use the following naming convention:
   - visa_logo.png
   - mastercard_logo.png
   - amex_logo.png
   - discover_logo.png
   - jcb_logo.png
   - diners_logo.png
   - unionpay_logo.png

6. The LOGO_ASSETS object in this file already uses the correct require() paths
7. Test the logos by setting useImageLogo={true} in CompanyLogo component

Note: Make sure to respect each company's brand guidelines when using their logos.
`;
