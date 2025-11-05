import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { CardPreviewProps } from '../types';
// import { useCardType } from '../hooks/useCardType';
import { useCardFormatting } from '../hooks/useCardFormatting';
import { CompanyLogo } from './CompanyLogo';
import { GradientBackground } from './GradientBackground';

export const CardPreview: React.FC<CardPreviewProps> = ({
  cardData,
  cardType,
  style,
  cardStyle,
  textStyle,
  flipped = false,
  onFlip,
  testID,
  showCompanyLogo = true,
  customBackgroundImage,
  useDefaultBackground = true,
  enableAnimations = true,
  animationDuration = 300,
}) => {
  const { formatMaskedCardNumber, truncateCardholderName } =
    useCardFormatting();

  const handleFlip = () => {
    if (onFlip) {
      onFlip();
    }
  };

  const maskedNumber = formatMaskedCardNumber(cardData.number, cardType);
  const truncatedName = truncateCardholderName(
    cardData.name || 'CARDHOLDER NAME'
  );

  // Animation values
  const flipAnimation = React.useRef(new Animated.Value(0)).current;
  const scaleAnimation = React.useRef(new Animated.Value(1)).current;

  // Handle flip animation
  React.useEffect(() => {
    if (enableAnimations) {
      Animated.timing(flipAnimation, {
        toValue: flipped ? 1 : 0,
        duration: animationDuration,
        useNativeDriver: true,
      }).start();
    }
  }, [flipped, enableAnimations, animationDuration, flipAnimation]);

  // Handle scale animation on press
  const handlePressIn = () => {
    if (enableAnimations) {
      Animated.spring(scaleAnimation, {
        toValue: 0.95,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (enableAnimations) {
      Animated.spring(scaleAnimation, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  };

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  return (
    <View style={[styles.container, style]} testID={testID}>
      <TouchableOpacity
        style={[styles.card, cardStyle]}
        onPress={handleFlip}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
      >
        <Animated.View
          style={[
            styles.cardInner,
            {
              transform: [{ scale: scaleAnimation }],
            },
          ]}
        >
          <GradientBackground
            cardType={cardType}
            customBackgroundImage={customBackgroundImage || undefined}
            useDefaultBackground={useDefaultBackground}
            style={styles.background}
          >
            {!flipped ? (
              // Front of card
              <Animated.View style={[styles.front, frontAnimatedStyle]}>
                <View style={styles.topRow}>
                  <View style={styles.chip} />
                  {showCompanyLogo && (
                    <CompanyLogo
                      cardType={cardType}
                      size={50}
                      useImageLogo={true}
                      testID={`${testID}-company-logo`}
                    />
                  )}
                </View>

                <View style={styles.middleRow}>
                  <Text style={[styles.cardNumber, textStyle]}>
                    {maskedNumber}
                  </Text>
                </View>

                <View style={styles.bottomRow}>
                  <View style={styles.cardholderContainer}>
                    <Text style={[styles.cardholderLabel, textStyle]}>
                      CARDHOLDER
                    </Text>
                    <Text style={[styles.cardholderName, textStyle]}>
                      {truncatedName}
                    </Text>
                  </View>

                  <View style={styles.expiryContainer}>
                    <Text style={[styles.expiryLabel, textStyle]}>EXPIRES</Text>
                    <Text style={[styles.expiry, textStyle]}>
                      {cardData.expiry || 'MM/YY'}
                    </Text>
                  </View>
                </View>
              </Animated.View>
            ) : (
              // Back of card
              <Animated.View style={[styles.back, backAnimatedStyle]}>
                <View style={styles.magneticStripe} />
                <View style={styles.cvvContainer}>
                  <View style={styles.cvvLabel}>
                    <Text style={[styles.cvvText, textStyle]}>CVV</Text>
                  </View>
                  <View style={styles.cvvValue}>
                    <Text style={[styles.cvvNumber, textStyle]}>
                      {cardData.cvc ? '***' : '***'}
                    </Text>
                  </View>
                </View>
              </Animated.View>
            )}
          </GradientBackground>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  card: {
    width: 300,
    height: 190,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardInner: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  background: {
    flex: 1,
    padding: 20,
  },
  front: {
    flex: 1,
    justifyContent: 'space-between',
  },
  back: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    width: 40,
    height: 30,
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    opacity: 0.9,
  },
  middleRow: {
    flex: 1,
    justifyContent: 'center',
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardholderContainer: {
    flex: 1,
  },
  cardholderLabel: {
    fontSize: 8,
    fontWeight: '500',
    color: '#FFFFFF',
    opacity: 0.7,
    marginBottom: 2,
  },
  cardholderName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  expiryContainer: {
    alignItems: 'flex-end',
  },
  expiryLabel: {
    fontSize: 8,
    fontWeight: '500',
    color: '#FFFFFF',
    opacity: 0.7,
    marginBottom: 2,
  },
  expiry: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  magneticStripe: {
    height: 40,
    backgroundColor: '#000000',
    marginTop: 20,
    borderRadius: 4,
  },
  cvvContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  cvvLabel: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  cvvText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#000000',
  },
  cvvValue: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    minWidth: 60,
    alignItems: 'center',
  },
  cvvNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    letterSpacing: 2,
  },
});
