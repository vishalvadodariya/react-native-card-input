// Main working component
export { CreditCardInput } from './components/CreditCardInput';

// Individual components
export { CardPreview } from './components/CardPreview';
export { CompanyLogo } from './components/CompanyLogo';
export { GradientBackground } from './components/GradientBackground';
export { CardNumberInput } from './components/CardNumberInput';
export { ExpiryInput } from './components/ExpiryInput';
export { CVVInput } from './components/CVVInput';
export { CardholderInput } from './components/CardholderInput';
export { ZipCodeInput } from './components/ZipCodeInput';

// Types
export type { CreditCardData, CreditCardInputProps } from './types';
export type { CardPreviewProps, CardType, CardTypeConfig } from './types';
export type { ValidationResult, InputFieldProps } from './types';

// Hooks
export { useCardValidation } from './hooks/useCardValidation';
export { useCardType } from './hooks/useCardType';
export { useCardFormatting } from './hooks/useCardFormatting';

// Utils
export {
  detectCardType,
  getCardTypeConfig,
  getCardTypeDisplayName,
  getCardTypeColor,
} from './utils/cardTypes';
export {
  validateCardNumber,
  validateExpiry,
  validateCVC,
  validateCardholderName,
  validateZipCode,
  validateCreditCardData,
} from './utils/validation';
export {
  formatCardNumber,
  formatExpiry,
  formatCVC,
  formatCardholderName,
  formatZipCode,
} from './utils/formatting';
export {
  getLogoAsset,
  hasLogoAsset,
  getAllLogoAssets,
} from './utils/logoAssets';
export {
  getDefaultGradient,
  getCompanyLogoPath,
  getCompanyLogoColor,
} from './utils/cardAssets';

// Default export
export { CreditCardInput as default } from './components/CreditCardInput';
