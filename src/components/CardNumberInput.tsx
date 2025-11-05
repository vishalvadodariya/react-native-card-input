import React, { useState, useCallback, forwardRef } from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { InputFieldProps, CardType } from '../types';
import { useCardType } from '../hooks/useCardType';
import { useCardFormatting } from '../hooks/useCardFormatting';

export interface CardNumberInputProps
  extends Omit<InputFieldProps, 'keyboardType' | 'maxLength'> {
  onCardTypeChange?: (cardType: CardType) => void;
  showCardType?: boolean;
}

export const CardNumberInput = forwardRef<TextInput, CardNumberInputProps>(
  (
    {
      value,
      onChangeText,
      placeholder = '1234 5678 9012 3456',
      style,
      inputStyle,
      containerStyle,
      error,
      testID,
      onCardTypeChange,
      showCardType = false,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const { cardType, getCardTypeDisplayName } = useCardType(value);
    const { formatCardNumberInput } = useCardFormatting();

    const handleFocus = useCallback(() => {
      setIsFocused(true);
      onFocus?.();
    }, [onFocus]);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
      onBlur?.();
    }, [onBlur]);

    const handleTextChange = useCallback(
      (text: string) => {
        // Get the last character entered
        const lastChar =
          text.length > value.length ? text[text.length - 1] : '';

        // Format the input
        const formatted = formatCardNumberInput(value, lastChar, cardType);

        // Notify parent of card type change
        if (onCardTypeChange && cardType !== 'unknown') {
          onCardTypeChange(cardType);
        }

        onChangeText(formatted);
      },
      [value, cardType, formatCardNumberInput, onChangeText, onCardTypeChange]
    );

    return (
      <View style={[styles.container, containerStyle]}>
        <View
          style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
          ]}
        >
          <TextInput
            ref={ref}
            value={value}
            onChangeText={handleTextChange}
            placeholder={placeholder}
            style={[styles.input, inputStyle]}
            keyboardType='numeric'
            maxLength={23} // Maximum length for formatted card numbers
            onFocus={handleFocus}
            onBlur={handleBlur}
            autoComplete='cc-number'
            textContentType='creditCardNumber'
            returnKeyType='next'
            testID={testID}
          />
          {showCardType && cardType !== 'unknown' && (
            <Text style={styles.cardTypeText}>
              {getCardTypeDisplayName(cardType)}
            </Text>
          )}
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  inputContainerFocused: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    fontFamily: 'System',
  },
  cardTypeText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 8,
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
    marginLeft: 4,
  },
});
