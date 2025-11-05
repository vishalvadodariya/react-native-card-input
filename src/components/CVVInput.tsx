import React, { useState, useCallback } from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { InputFieldProps, CardType } from '../types';
import { useCardFormatting } from '../hooks/useCardFormatting';
import { getCVCLength } from '../utils/cardTypes';

export interface CVVInputProps
  extends Omit<
    InputFieldProps,
    'keyboardType' | 'maxLength' | 'secureTextEntry'
  > {
  cardType?: CardType;
}

export const CVVInput: React.FC<CVVInputProps> = ({
  value,
  onChangeText,
  placeholder = '123',
  style,
  inputStyle,
  containerStyle,
  error,
  testID,
  cardType = 'unknown',
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { formatCVCInput } = useCardFormatting();
  const maxLength = getCVCLength(cardType);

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
      const lastChar = text.length > value.length ? text[text.length - 1] : '';

      // Format the input
      const formatted = formatCVCInput(value, lastChar, cardType);

      onChangeText(formatted);
    },
    [value, cardType, formatCVCInput, onChangeText]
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
          keyboardType='numeric'
          maxLength={maxLength}
          secureTextEntry={true}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoComplete='cc-csc'
          textContentType='none'
          returnKeyType='done'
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
