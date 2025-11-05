import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { CardType } from '../types';
import { getCompanyLogoColor } from '../utils/cardAssets';
import { getLogoAsset } from '../utils/logoAssets';

interface CompanyLogoProps {
  cardType: CardType;
  size?: number;
  style?: any;
  testID?: string;
  useImageLogo?: boolean;
  customLogos?: {
    [key in CardType]?: ImageSourcePropType;
  };
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  cardType,
  size = 40,
  style,
  testID,
  useImageLogo = false,
  customLogos,
}) => {
  const logoColor = getCompanyLogoColor(cardType);

  // Get logo asset from utility
  const logoImage = customLogos?.[cardType] || getLogoAsset(cardType);

  // Get logo text for fallback
  const getLogoText = (type: CardType): string => {
    switch (type) {
      case 'visa':
        return 'VISA';
      case 'mastercard':
        return 'MC';
      case 'amex':
        return 'AMEX';
      case 'discover':
        return 'DISCOVER';
      case 'jcb':
        return 'JCB';
      case 'diners':
        return 'DINERS';
      case 'unionpay':
        return 'UNIONPAY';
      default:
        return 'CARD';
    }
  };

  const logoText = getLogoText(cardType);

  // If using image logo and image is available
  if (useImageLogo && logoImage) {
    return (
      <View
        style={[
          styles.container,
          {
            width: size,
            height: size * 0.6, // Maintain aspect ratio
          },
          style,
        ]}
        testID={testID}
      >
        <Image
          source={logoImage}
          style={[
            styles.logoImage,
            {
              width: size,
              height: size * 0.6,
            },
          ]}
          resizeMode='contain'
        />
      </View>
    );
  }

  // Fallback to text logo
  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size * 0.6, // Maintain aspect ratio
        },
        style,
      ]}
      testID={testID}
    >
      <Text
        style={[styles.logoText, { color: logoColor, fontSize: size * 0.3 }]}
      >
        {logoText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    paddingHorizontal: 4,
  },
  logoText: {
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  logoImage: {
    // Image styles are handled inline for dynamic sizing
  },
});
