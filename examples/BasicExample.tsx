import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { CreditCardInput, CreditCardData, ValidationResult } from '../src';

const BasicExample: React.FC = () => {
  const [cardData, setCardData] = useState<CreditCardData>({
    number: '',
    expiry: '',
    cvc: '',
    name: '',
    zipCode: '',
  });

  const [isValid, setIsValid] = useState(false);

  const handleCardChange = (data: CreditCardData) => {
    setCardData(data);
  };

  const handleValidation = (valid: boolean, validation: ValidationResult) => {
    setIsValid(valid);
    console.log('Validation result:', validation);
  };

  const handleSubmit = () => {
    if (isValid) {
      Alert.alert('Success', 'Credit card information is valid!', [
        { text: 'OK' }
      ]);
    } else {
      Alert.alert('Error', 'Please check your credit card information.', [
        { text: 'OK' }
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Credit Card Input Example</Text>
      
      <CreditCardInput
        value={cardData}
        onChange={handleCardChange}
        onValid={handleValidation}
        showCardPreview={true}
        showCardType={true}
        showZipCode={true}
        showCardholderName={true}
        labels={{
          number: 'Card Number',
          expiry: 'Expiry Date',
          cvc: 'CVC',
          name: 'Cardholder Name',
          zipCode: 'ZIP Code',
        }}
        placeholders={{
          number: '1234 5678 9012 3456',
          expiry: 'MM/YY',
          cvc: '123',
          name: 'John Doe',
          zipCode: '12345',
        }}
        validateOnChange={true}
        validateOnBlur={true}
        autoFocus={false}
        theme="light"
        testID="CreditCardInput"
      />

      <TouchableOpacity
        style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}
        onPress={handleSubmit}
        disabled={!isValid}
      >
        <Text style={[styles.submitButtonText, !isValid && styles.submitButtonTextDisabled]}>
          Submit Payment
        </Text>
      </TouchableOpacity>

      <View style={styles.debugContainer}>
        <Text style={styles.debugTitle}>Debug Info:</Text>
        <Text style={styles.debugText}>Valid: {isValid ? 'Yes' : 'No'}</Text>
        <Text style={styles.debugText}>Card Number: {cardData.number}</Text>
        <Text style={styles.debugText}>Expiry: {cardData.expiry}</Text>
        <Text style={styles.debugText}>CVC: {cardData.cvc}</Text>
        <Text style={styles.debugText}>Name: {cardData.name}</Text>
        <Text style={styles.debugText}>ZIP: {cardData.zipCode}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButtonTextDisabled: {
    color: '#999999',
  },
  debugContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  debugText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#666',
    fontFamily: 'monospace',
  },
});

export default BasicExample;







