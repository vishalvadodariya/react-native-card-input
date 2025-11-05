import { useState, useEffect, useCallback } from 'react';
import { CreditCardData, ValidationResult, CardType } from '../types';
import { validateCreditCardData, validateField } from '../utils/validation';
import { detectCardType } from '../utils/cardTypes';

export interface UseCardValidationReturn {
  isValid: boolean;
  errors: ValidationResult['errors'];
  validate: () => ValidationResult;
  validateField: (
    field: keyof CreditCardData,
    value: string
  ) => string | undefined;
  clearErrors: () => void;
  clearFieldError: (field: keyof CreditCardData) => void;
}

/**
 * Hook for credit card validation
 * @param cardData - The credit card data to validate
 * @param validateOnChange - Whether to validate on data change
 * @returns Validation state and methods
 */
export const useCardValidation = (
  cardData: CreditCardData,
  validateOnChange: boolean = true
): UseCardValidationReturn => {
  const [validation, setValidation] = useState<ValidationResult>({
    isValid: false,
    errors: {},
  });

  const validate = useCallback((): ValidationResult => {
    const result = validateCreditCardData(cardData);
    setValidation(result);
    return result;
  }, [cardData]);

  const validateFieldCallback = useCallback(
    (field: keyof CreditCardData, value: string): string | undefined => {
      const cardType =
        field === 'cvc' ? detectCardType(cardData.number) : undefined;
      return validateField(field, value, cardType);
    },
    [cardData.number]
  );

  const clearErrors = useCallback(() => {
    setValidation({
      isValid: false,
      errors: {},
    });
  }, []);

  const clearFieldError = useCallback((field: keyof CreditCardData) => {
    setValidation(prev => ({
      ...prev,
      errors: {
        ...prev.errors,
        [field]: undefined,
      },
    }));
  }, []);

  // Validate on data change if enabled
  useEffect(() => {
    if (validateOnChange) {
      validate();
    }
  }, [cardData, validate, validateOnChange]);

  return {
    isValid: validation.isValid,
    errors: validation.errors,
    validate,
    validateField: validateFieldCallback,
    clearErrors,
    clearFieldError,
  };
};
