import {
  validateCardNumber,
  validateCardNumberForType,
  validateExpiry,
  validateCVC,
  validateCardholderName,
  validateZipCode,
  validateCreditCardData,
  validateField,
} from '../validation';
import { CreditCardData } from '../../types';

describe('validation', () => {
  describe('validateCardNumber', () => {
    it('should validate correct Visa card number', () => {
      expect(validateCardNumber('4111111111111111')).toBe(true);
    });

    it('should validate correct Mastercard number', () => {
      expect(validateCardNumber('5555555555554444')).toBe(true);
    });

    it('should validate correct American Express number', () => {
      expect(validateCardNumber('378282246310005')).toBe(true);
    });

    it('should reject invalid card number', () => {
      expect(validateCardNumber('1234567890123456')).toBe(false);
    });

    it('should reject card number with non-digits', () => {
      expect(validateCardNumber('4111-1111-1111-1111')).toBe(false);
    });

    it('should reject card number that is too short', () => {
      expect(validateCardNumber('411111111111')).toBe(false);
    });

    it('should reject card number that is too long', () => {
      expect(validateCardNumber('41111111111111111111')).toBe(false);
    });
  });

  describe('validateExpiry', () => {
    it('should validate future expiry date', () => {
      const futureYear = new Date().getFullYear() + 1;
      const futureExpiry = `12/${futureYear.toString().slice(-2)}`;
      expect(validateExpiry(futureExpiry)).toBe(true);
    });

    it('should reject past expiry date', () => {
      const pastYear = new Date().getFullYear() - 1;
      const pastExpiry = `12/${pastYear.toString().slice(-2)}`;
      expect(validateExpiry(pastExpiry)).toBe(false);
    });

    it('should reject invalid month', () => {
      expect(validateExpiry('13/25')).toBe(false);
    });

    it('should reject invalid format', () => {
      expect(validateExpiry('12-25')).toBe(false);
    });
  });

  describe('validateCVC', () => {
    it('should validate 3-digit CVC for Visa', () => {
      expect(validateCVC('123', 'visa')).toBe(true);
    });

    it('should validate 4-digit CVC for American Express', () => {
      expect(validateCVC('1234', 'amex')).toBe(true);
    });

    it('should reject 3-digit CVC for American Express', () => {
      expect(validateCVC('123', 'amex')).toBe(false);
    });

    it('should reject 4-digit CVC for Visa', () => {
      expect(validateCVC('1234', 'visa')).toBe(false);
    });

    it('should reject CVC with non-digits', () => {
      expect(validateCVC('12a', 'visa')).toBe(false);
    });
  });

  describe('validateCardholderName', () => {
    it('should validate proper name', () => {
      expect(validateCardholderName('John Doe')).toBe(true);
    });

    it('should validate name with hyphen', () => {
      expect(validateCardholderName('Mary-Jane Smith')).toBe(true);
    });

    it('should validate name with apostrophe', () => {
      expect(validateCardholderName("O'Connor")).toBe(true);
    });

    it('should reject name with numbers', () => {
      expect(validateCardholderName('John123')).toBe(false);
    });

    it('should reject name that is too short', () => {
      expect(validateCardholderName('J')).toBe(false);
    });

    it('should reject empty name', () => {
      expect(validateCardholderName('')).toBe(false);
    });
  });

  describe('validateZipCode', () => {
    it('should validate US ZIP code', () => {
      expect(validateZipCode('12345')).toBe(true);
    });

    it('should validate Canadian postal code', () => {
      expect(validateZipCode('K1A 0A6')).toBe(true);
    });

    it('should validate UK postal code', () => {
      expect(validateZipCode('SW1A 1AA')).toBe(true);
    });

    it('should reject ZIP code with special characters', () => {
      expect(validateZipCode('12345!')).toBe(false);
    });

    it('should reject ZIP code that is too short', () => {
      expect(validateZipCode('12')).toBe(false);
    });
  });

  describe('validateCreditCardData', () => {
    it('should validate complete valid card data', () => {
      const validData: CreditCardData = {
        number: '4111111111111111',
        expiry: '12/25',
        cvc: '123',
        name: 'John Doe',
        zipCode: '12345',
      };

      const result = validateCreditCardData(validData);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should invalidate incomplete card data', () => {
      const invalidData: CreditCardData = {
        number: '',
        expiry: '',
        cvc: '',
        name: '',
        zipCode: '',
      };

      const result = validateCreditCardData(invalidData);
      expect(result.isValid).toBe(false);
      expect(result.errors.number).toBeDefined();
      expect(result.errors.expiry).toBeDefined();
      expect(result.errors.cvc).toBeDefined();
    });
  });

  describe('validateField', () => {
    it('should validate card number field', () => {
      expect(validateField('number', '4111111111111111')).toBeUndefined();
      expect(validateField('number', '1234567890123456')).toBe(
        'Invalid card number'
      );
    });

    it('should validate expiry field', () => {
      const futureYear = new Date().getFullYear() + 1;
      const futureExpiry = `12/${futureYear.toString().slice(-2)}`;
      expect(validateField('expiry', futureExpiry)).toBeUndefined();
      expect(validateField('expiry', '13/25')).toBe('Invalid expiry date');
    });

    it('should validate CVC field', () => {
      expect(validateField('cvc', '123', 'visa')).toBeUndefined();
      expect(validateField('cvc', '12', 'visa')).toBe('Invalid CVC');
    });
  });
});
