import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { CreditCardInputProps, CreditCardData } from '../types';
import { useCardValidation } from '../hooks/useCardValidation';
import { useCardType } from '../hooks/useCardType';
import { CardPreview } from './CardPreview';
import { CardNumberInput } from './CardNumberInput';
import { ExpiryInput } from './ExpiryInput';
import { CVVInput } from './CVVInput';
import { CardholderInput } from './CardholderInput';
import { ZipCodeInput } from './ZipCodeInput';

export const CreditCardInput: React.FC<CreditCardInputProps> = ({
  value = { number: '', expiry: '', cvc: '', name: '', zipCode: '' },
  onChange,
  onValid,
  showCardPreview = true,
  showCardType = true,
  showZipCode = true,
  showCardholderName = true,
  containerStyle,
  inputContainerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  labels = {},
  placeholders = {},
  validateOnChange = true,
  validateOnBlur = true,
  customValidation,
  autoFocus = false,
  focusOnMount = false,
  blurOnSubmit = true,
  accessibilityLabel = 'Credit Card Input',
  accessibilityHint = 'Enter your credit card information',
  testID = 'CreditCardInput',
  cardPreviewProps,
  colors,
  customBackgroundImage,
  onFocus,
  onBlur,
  onCardTypeChange,
  onValidationChange,
}) => {
  const [cardData, setCardData] = useState<CreditCardData>(value);
  const [focusedField, setFocusedField] = useState<keyof CreditCardData | null>(
    null
  );
  const [cardFlipped, setCardFlipped] = useState(false);
  const cardNumberRef = useRef<TextInput>(null);

  const { cardType } = useCardType(cardData.number);
  const { isValid, errors, validateField } = useCardValidation(
    cardData,
    validateOnChange
  );

  // Apply custom validation if provided
  const customErrors = React.useMemo(() => {
    if (!customValidation) return {};

    const errors: Partial<CreditCardData> = {};

    if (customValidation.number && cardData.number) {
      const error = customValidation.number(cardData.number);
      if (error) errors.number = error;
    }

    if (customValidation.expiry && cardData.expiry) {
      const error = customValidation.expiry(cardData.expiry);
      if (error) errors.expiry = error;
    }

    if (customValidation.cvc && cardData.cvc) {
      const error = customValidation.cvc(cardData.cvc, cardType);
      if (error) errors.cvc = error;
    }

    if (customValidation.name && cardData.name) {
      const error = customValidation.name(cardData.name);
      if (error) errors.name = error;
    }

    if (customValidation.zipCode && cardData.zipCode) {
      const error = customValidation.zipCode(cardData.zipCode);
      if (error) errors.zipCode = error;
    }

    return errors;
  }, [customValidation, cardData, cardType]);

  // Merge standard errors with custom errors
  const allErrors = React.useMemo(
    () => ({
      ...errors,
      ...customErrors,
    }),
    [errors, customErrors]
  );

  const isFullyValid = React.useMemo(() => {
    return isValid && Object.keys(customErrors).length === 0;
  }, [isValid, customErrors]);

  // Update internal state when external value changes
  useEffect(() => {
    setCardData(value);
  }, [value]);

  // Notify parent of validation changes
  useEffect(() => {
    if (onValid) {
      onValid(isFullyValid, { isValid: isFullyValid, errors: allErrors });
    }
    if (onValidationChange) {
      onValidationChange({ isValid: isFullyValid, errors: allErrors });
    }
  }, [isFullyValid, allErrors, onValid, onValidationChange]);

  // Notify parent of card type changes
  useEffect(() => {
    if (onCardTypeChange && cardType !== 'unknown') {
      onCardTypeChange(cardType);
    }
  }, [cardType, onCardTypeChange]);

  // Handle focus on mount
  useEffect(() => {
    if (focusOnMount && cardNumberRef.current) {
      cardNumberRef.current.focus();
    }
  }, [focusOnMount]);

  const handleFieldChange = useCallback(
    (field: keyof CreditCardData, newValue: string) => {
      const updatedData = { ...cardData, [field]: newValue };
      setCardData(updatedData);
      onChange(updatedData);
    },
    [cardData, onChange]
  );

  const handleFieldFocus = useCallback(
    (field: keyof CreditCardData) => {
      setFocusedField(field);
      onFocus?.(field);

      // Note: We're not flipping the card on CVV focus as requested
      // The card will only flip when manually tapped
      // This provides a better user experience without unwanted rotation
    },
    [onFocus]
  );

  const handleFieldBlur = useCallback(
    (field: keyof CreditCardData) => {
      setFocusedField(null);
      onBlur?.(field);

      // Validate field on blur if enabled
      if (validateOnBlur) {
        validateField(field, cardData[field] || '');
      }
    },
    [onBlur, validateOnBlur, validateField, cardData]
  );

  const handleCardFlip = useCallback(() => {
    setCardFlipped(!cardFlipped);
  }, [cardFlipped]);

  const defaultLabels = {
    number: 'Card Number',
    expiry: 'Expiry Date',
    cvc: 'CVC',
    name: 'Cardholder Name',
    zipCode: 'ZIP Code',
    ...labels,
  };

  const defaultPlaceholders = {
    number: '1234 5678 9012 3456',
    expiry: 'MM/YY',
    cvc: '123',
    name: 'Cardholder Name',
    zipCode: 'ZIP Code',
    ...placeholders,
  };

  const themeColors = {
    primary: '#007AFF',
    secondary: '#5856D6',
    background: '#FFFFFF',
    surface: '#F2F2F7',
    text: '#000000',
    textSecondary: '#8E8E93',
    border: '#E0E0E0',
    error: '#FF3B30',
    success: '#34C759',
    warning: '#FF9500',
    info: '#007AFF',
    ...colors,
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      backgroundColor: themeColors.background,
    },
    label: {
      color: themeColors.text,
      ...(labelStyle as any),
    },
    error: {
      color: themeColors.error,
      ...(errorStyle as any),
    },
    input: {
      color: themeColors.text,
      ...(inputStyle as any),
    },
  });

  return (
    <ScrollView
      style={[styles.container, dynamicStyles.container, containerStyle]}
      contentContainerStyle={styles.contentContainer}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      {showCardPreview && (
        <CardPreview
          cardData={cardData}
          cardType={cardType}
          flipped={cardFlipped}
          onFlip={handleCardFlip}
          showCompanyLogo={true}
          customBackgroundImage={customBackgroundImage || undefined}
          useDefaultBackground={!customBackgroundImage}
          enableAnimations={true}
          animationDuration={300}
          {...(cardPreviewProps as any)}
        />
      )}

      <View style={[styles.inputsContainer, inputContainerStyle]}>
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, dynamicStyles.label]}>
            {defaultLabels.number}
          </Text>
          <CardNumberInput
            ref={cardNumberRef}
            value={cardData.number}
            onChangeText={text => handleFieldChange('number', text)}
            placeholder={defaultPlaceholders.number}
            error={allErrors.number || ''}
            onFocus={() => handleFieldFocus('number')}
            onBlur={() => handleFieldBlur('number')}
            onCardTypeChange={onCardTypeChange}
            showCardType={showCardType}
            inputStyle={dynamicStyles.input}
            testID={`${testID}-number`}
            returnKeyType='next'
            blurOnSubmit={blurOnSubmit}
          />
        </View>

        <View style={styles.rowContainer}>
          <View style={[styles.fieldContainer, styles.halfWidth]}>
            <Text style={[styles.label, dynamicStyles.label]}>
              {defaultLabels.expiry}
            </Text>
            <ExpiryInput
              value={cardData.expiry}
              onChangeText={text => handleFieldChange('expiry', text)}
              placeholder={defaultPlaceholders.expiry}
              error={allErrors.expiry || ''}
              onFocus={() => handleFieldFocus('expiry')}
              onBlur={() => handleFieldBlur('expiry')}
              inputStyle={dynamicStyles.input}
              testID={`${testID}-expiry`}
              returnKeyType='next'
              blurOnSubmit={blurOnSubmit}
            />
          </View>

          <View style={[styles.fieldContainer, styles.halfWidth]}>
            <Text style={[styles.label, dynamicStyles.label]}>
              {defaultLabels.cvc}
            </Text>
            <CVVInput
              value={cardData.cvc}
              onChangeText={text => handleFieldChange('cvc', text)}
              placeholder={defaultPlaceholders.cvc}
              error={allErrors.cvc || ''}
              cardType={cardType}
              onFocus={() => handleFieldFocus('cvc')}
              onBlur={() => handleFieldBlur('cvc')}
              inputStyle={dynamicStyles.input}
              testID={`${testID}-cvc`}
              returnKeyType={
                showCardholderName || showZipCode ? 'next' : 'done'
              }
              blurOnSubmit={blurOnSubmit}
            />
          </View>
        </View>

        {showCardholderName && (
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, dynamicStyles.label]}>
              {defaultLabels.name}
            </Text>
            <CardholderInput
              value={cardData.name || ''}
              onChangeText={text => handleFieldChange('name', text)}
              placeholder={defaultPlaceholders.name}
              error={allErrors.name || ''}
              onFocus={() => handleFieldFocus('name')}
              onBlur={() => handleFieldBlur('name')}
              inputStyle={dynamicStyles.input}
              testID={`${testID}-name`}
              returnKeyType={showZipCode ? 'next' : 'done'}
              blurOnSubmit={blurOnSubmit}
            />
          </View>
        )}

        {showZipCode && (
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, dynamicStyles.label]}>
              {defaultLabels.zipCode}
            </Text>
            <ZipCodeInput
              value={cardData.zipCode || ''}
              onChangeText={text => handleFieldChange('zipCode', text)}
              placeholder={defaultPlaceholders.zipCode}
              error={allErrors.zipCode || ''}
              onFocus={() => handleFieldFocus('zipCode')}
              onBlur={() => handleFieldBlur('zipCode')}
              inputStyle={dynamicStyles.input}
              testID={`${testID}-zipCode`}
              returnKeyType='done'
              blurOnSubmit={blurOnSubmit}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  inputsContainer: {
    gap: 16,
  },
  fieldContainer: {
    marginBottom: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000000',
  },
});
