import { useCallback } from 'react';
import { CardType } from '../types';
import {
  formatCardNumber,
  formatExpiry,
  formatCVC,
  formatCardholderName,
  formatZipCode,
  unformatCardNumber,
  unformatExpiry,
  unformatCVC,
  maskCardNumber,
  maskCVC,
  formatMaskedCardNumber,
  truncateCardholderName,
  formatCardNumberInput,
  formatExpiryInput,
  formatCVCInput,
} from '../utils/formatting';

export interface UseCardFormattingReturn {
  formatCardNumber: (number: string, cardType: CardType) => string;
  formatExpiry: (expiry: string) => string;
  formatCVC: (cvc: string) => string;
  formatCardholderName: (name: string) => string;
  formatZipCode: (zipCode: string) => string;
  unformatCardNumber: (number: string) => string;
  unformatExpiry: (expiry: string) => string;
  unformatCVC: (cvc: string) => string;
  maskCardNumber: (number: string, visibleDigits?: number) => string;
  maskCVC: (cvc: string) => string;
  formatMaskedCardNumber: (
    number: string,
    cardType: CardType,
    visibleDigits?: number
  ) => string;
  truncateCardholderName: (name: string, maxLength?: number) => string;
  formatCardNumberInput: (
    number: string,
    newChar: string,
    cardType: CardType
  ) => string;
  formatExpiryInput: (expiry: string, newChar: string) => string;
  formatCVCInput: (cvc: string, newChar: string, cardType: CardType) => string;
}

/**
 * Hook for credit card formatting utilities
 * @returns Formatting functions
 */
export const useCardFormatting = (): UseCardFormattingReturn => {
  const formatCardNumberCallback = useCallback(
    (number: string, cardType: CardType) => formatCardNumber(number, cardType),
    []
  );

  const formatExpiryCallback = useCallback(
    (expiry: string) => formatExpiry(expiry),
    []
  );

  const formatCVCCallback = useCallback((cvc: string) => formatCVC(cvc), []);

  const formatCardholderNameCallback = useCallback(
    (name: string) => formatCardholderName(name),
    []
  );

  const formatZipCodeCallback = useCallback(
    (zipCode: string) => formatZipCode(zipCode),
    []
  );

  const unformatCardNumberCallback = useCallback(
    (number: string) => unformatCardNumber(number),
    []
  );

  const unformatExpiryCallback = useCallback(
    (expiry: string) => unformatExpiry(expiry),
    []
  );

  const unformatCVCCallback = useCallback(
    (cvc: string) => unformatCVC(cvc),
    []
  );

  const maskCardNumberCallback = useCallback(
    (number: string, visibleDigits: number = 4) =>
      maskCardNumber(number, visibleDigits),
    []
  );

  const maskCVCCallback = useCallback((cvc: string) => maskCVC(cvc), []);

  const formatMaskedCardNumberCallback = useCallback(
    (number: string, cardType: CardType, visibleDigits: number = 4) =>
      formatMaskedCardNumber(number, cardType, visibleDigits),
    []
  );

  const truncateCardholderNameCallback = useCallback(
    (name: string, maxLength: number = 20) =>
      truncateCardholderName(name, maxLength),
    []
  );

  const formatCardNumberInputCallback = useCallback(
    (number: string, newChar: string, cardType: CardType) =>
      formatCardNumberInput(number, newChar, cardType),
    []
  );

  const formatExpiryInputCallback = useCallback(
    (expiry: string, newChar: string) => formatExpiryInput(expiry, newChar),
    []
  );

  const formatCVCInputCallback = useCallback(
    (cvc: string, newChar: string, cardType: CardType) =>
      formatCVCInput(cvc, newChar, cardType),
    []
  );

  return {
    formatCardNumber: formatCardNumberCallback,
    formatExpiry: formatExpiryCallback,
    formatCVC: formatCVCCallback,
    formatCardholderName: formatCardholderNameCallback,
    formatZipCode: formatZipCodeCallback,
    unformatCardNumber: unformatCardNumberCallback,
    unformatExpiry: unformatExpiryCallback,
    unformatCVC: unformatCVCCallback,
    maskCardNumber: maskCardNumberCallback,
    maskCVC: maskCVCCallback,
    formatMaskedCardNumber: formatMaskedCardNumberCallback,
    truncateCardholderName: truncateCardholderNameCallback,
    formatCardNumberInput: formatCardNumberInputCallback,
    formatExpiryInput: formatExpiryInputCallback,
    formatCVCInput: formatCVCInputCallback,
  };
};
