import React, { useState, useCallback } from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { InputFieldProps } from '../types';
import { useCardFormatting } from '../hooks/useCardFormatting';

export interface CardholderInputProps
  extends Omit<InputFieldProps, 'keyboardType' | 'maxLength'> {}

export const CardholderInput: React.FC<CardholderInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Cardholder Name',
  style,
  inputStyle,
  containerStyle,
  error,
  testID,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { formatCardholderName } = useCardFormatting();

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
      // Format the cardholder name (capitalize first letter of each word)
      const formatted = formatCardholderName(text);
      onChangeText(formatted);
    },
    [formatCardholderName, onChangeText]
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
          {...props}
          testID={testID}
          value={value}
          onChangeText={handleTextChange}
          placeholder={placeholder}
          style={[styles.input, inputStyle]}
          keyboardType='default'
          maxLength={50} // Reasonable limit for names
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoComplete='name'
          textContentType='name'
          returnKeyType='next'
          autoCapitalize='words'
          autoCorrect={false}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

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
  errorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
    marginLeft: 4,
  },
});
