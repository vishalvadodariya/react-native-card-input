import {
  detectCardType,
  getCardTypeConfig,
  getCardTypeDisplayName,
  getCardTypeColor,
  getCVCLength,
  supportsLuhn,
  isValidCardLength,
} from '../cardTypes';

describe('cardTypes', () => {
  describe('detectCardType', () => {
    it('should detect Visa card', () => {
      expect(detectCardType('4111111111111111')).toBe('visa');
      expect(detectCardType('4000000000000002')).toBe('visa');
    });

    it('should detect Mastercard', () => {
      expect(detectCardType('5555555555554444')).toBe('mastercard');
      expect(detectCardType('2223003122003222')).toBe('mastercard');
    });

    it('should detect American Express', () => {
      expect(detectCardType('378282246310005')).toBe('amex');
      expect(detectCardType('371449635398431')).toBe('amex');
    });

    it('should detect Discover', () => {
      expect(detectCardType('6011111111111117')).toBe('discover');
      expect(detectCardType('6011000990139424')).toBe('discover');
    });

    it('should detect JCB', () => {
      expect(detectCardType('3530111333300000')).toBe('jcb');
    });

    it('should detect Diners Club', () => {
      expect(detectCardType('30569309025904')).toBe('diners');
    });

    it('should detect UnionPay', () => {
      expect(detectCardType('6200000000000000')).toBe('unionpay');
    });

    it('should return unknown for unrecognized card', () => {
      expect(detectCardType('1234567890123456')).toBe('unknown');
    });

    it('should handle formatted card numbers', () => {
      expect(detectCardType('4111 1111 1111 1111')).toBe('visa');
      expect(detectCardType('4111-1111-1111-1111')).toBe('visa');
    });
  });

  describe('getCardTypeConfig', () => {
    it('should return config for known card type', () => {
      const config = getCardTypeConfig('visa');
      expect(config).toBeDefined();
      expect(config?.type).toBe('visa');
      expect(config?.displayName).toBe('Visa');
    });

    it('should return null for unknown card type', () => {
      const config = getCardTypeConfig('unknown');
      expect(config).toBeNull();
    });
  });

  describe('getCardTypeDisplayName', () => {
    it('should return display name for known card type', () => {
      expect(getCardTypeDisplayName('visa')).toBe('Visa');
      expect(getCardTypeDisplayName('mastercard')).toBe('Mastercard');
      expect(getCardTypeDisplayName('amex')).toBe('American Express');
    });

    it('should return Unknown for unknown card type', () => {
      expect(getCardTypeDisplayName('unknown')).toBe('Unknown');
    });
  });

  describe('getCardTypeColor', () => {
    it('should return color for known card type', () => {
      expect(getCardTypeColor('visa')).toBe('#1A1F71');
      expect(getCardTypeColor('mastercard')).toBe('#EB001B');
    });

    it('should return default color for unknown card type', () => {
      expect(getCardTypeColor('unknown')).toBe('#000000');
    });
  });

  describe('getCVCLength', () => {
    it('should return correct CVC length for card types', () => {
      expect(getCVCLength('visa')).toBe(3);
      expect(getCVCLength('mastercard')).toBe(3);
      expect(getCVCLength('amex')).toBe(4);
    });

    it('should return default length for unknown card type', () => {
      expect(getCVCLength('unknown')).toBe(3);
    });
  });

  describe('supportsLuhn', () => {
    it('should return true for cards that support Luhn', () => {
      expect(supportsLuhn('visa')).toBe(true);
      expect(supportsLuhn('mastercard')).toBe(true);
      expect(supportsLuhn('amex')).toBe(true);
    });

    it('should return false for cards that do not support Luhn', () => {
      expect(supportsLuhn('unionpay')).toBe(false);
    });

    it('should return false for unknown card type', () => {
      expect(supportsLuhn('unknown')).toBe(false);
    });
  });

  describe('isValidCardLength', () => {
    it('should validate correct length for Visa', () => {
      expect(isValidCardLength('4111111111111111', 'visa')).toBe(true);
      expect(isValidCardLength('4111111111111', 'visa')).toBe(true);
    });

    it('should invalidate incorrect length for Visa', () => {
      expect(isValidCardLength('411111111111', 'visa')).toBe(false);
    });

    it('should validate correct length for American Express', () => {
      expect(isValidCardLength('378282246310005', 'amex')).toBe(true);
    });

    it('should invalidate incorrect length for American Express', () => {
      expect(isValidCardLength('37828224631000', 'amex')).toBe(false);
    });

    it('should return false for unknown card type', () => {
      expect(isValidCardLength('4111111111111111', 'unknown')).toBe(false);
    });
  });
});
