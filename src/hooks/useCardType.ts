import { useState, useEffect, useCallback } from 'react';
import { CardType, CardTypeConfig } from '../types';
import {
  detectCardType,
  getCardTypeConfig,
  getCardTypeDisplayName,
  getCardTypeColor,
  getCVCLength,
  supportsLuhn,
} from '../utils/cardTypes';

export interface UseCardTypeReturn {
  cardType: CardType;
  cardTypeConfig: CardTypeConfig | null;
  detectCardType: (number: string) => CardType;
  getCardTypeConfig: (type: CardType) => CardTypeConfig | null;
  getCardTypeDisplayName: (type: CardType) => string;
  getCardTypeColor: (type: CardType) => string;
  getCVCLength: (type: CardType) => number;
  supportsLuhn: (type: CardType) => boolean;
}

/**
 * Hook for credit card type detection and utilities
 * @param cardNumber - The card number to detect type from
 * @returns Card type utilities and current card type
 */
export const useCardType = (cardNumber: string = ''): UseCardTypeReturn => {
  const [cardType, setCardType] = useState<CardType>('unknown');
  const [cardTypeConfig, setCardTypeConfig] = useState<CardTypeConfig | null>(
    null
  );

  const detectCardTypeCallback = useCallback((number: string): CardType => {
    return detectCardType(number);
  }, []);

  const getCardTypeConfigCallback = useCallback(
    (type: CardType): CardTypeConfig | null => {
      return getCardTypeConfig(type);
    },
    []
  );

  const getCardTypeDisplayNameCallback = useCallback(
    (type: CardType): string => {
      return getCardTypeDisplayName(type);
    },
    []
  );

  const getCardTypeColorCallback = useCallback((type: CardType): string => {
    return getCardTypeColor(type);
  }, []);

  const getCVCLengthCallback = useCallback((type: CardType): number => {
    return getCVCLength(type);
  }, []);

  const supportsLuhnCallback = useCallback((type: CardType): boolean => {
    return supportsLuhn(type);
  }, []);

  // Update card type when card number changes
  useEffect(() => {
    const newCardType = detectCardType(cardNumber);
    const newCardTypeConfig = getCardTypeConfig(newCardType);

    setCardType(newCardType);
    setCardTypeConfig(newCardTypeConfig);
  }, [cardNumber]);

  return {
    cardType,
    cardTypeConfig,
    detectCardType: detectCardTypeCallback,
    getCardTypeConfig: getCardTypeConfigCallback,
    getCardTypeDisplayName: getCardTypeDisplayNameCallback,
    getCardTypeColor: getCardTypeColorCallback,
    getCVCLength: getCVCLengthCallback,
    supportsLuhn: supportsLuhnCallback,
  };
};
