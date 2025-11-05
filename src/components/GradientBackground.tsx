import React from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  ImageSourcePropType,
} from 'react-native';
import { CardType } from '../types';
import { getDefaultGradient } from '../utils/cardAssets';

interface GradientBackgroundProps {
  cardType: CardType;
  customBackgroundImage?: ImageSourcePropType;
  useDefaultBackground?: boolean;
  style?: any;
  children?: React.ReactNode;
  testID?: string;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  cardType,
  customBackgroundImage,
  useDefaultBackground = true,
  style,
  children,
  testID,
}) => {
  const gradientColors = getDefaultGradient(cardType);

  // If custom background image is provided, use it
  if (customBackgroundImage) {
    return (
      <ImageBackground
        source={customBackgroundImage}
        style={[styles.container, style]}
        resizeMode='cover'
        testID={testID}
      >
        {children}
      </ImageBackground>
    );
  }

  // If default background is requested, create a gradient-like effect
  if (useDefaultBackground) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: gradientColors[0],
            // Create a simple gradient effect using multiple layers
          },
          style,
        ]}
        testID={testID}
      >
        <View
          style={[
            styles.gradientOverlay,
            {
              backgroundColor: gradientColors[1],
              opacity: 0.3,
            },
          ]}
        />
        <View
          style={[
            styles.patternOverlay,
            {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          ]}
        />
        {children}
      </View>
    );
  }

  // Fallback to solid color
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: gradientColors[0],
        },
        style,
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
  },
  patternOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
    // Add a subtle pattern effect
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
