import React from 'react';
import { View, ViewProps, StyleSheet, Pressable } from 'react-native';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  padding?: number;
  backgroundColor?: string;
  elevation?: 1 | 2 | 3 | 4;
  onPress?: () => void;
  pressable?: boolean;
}

const elevationStyles = {
  1: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  2: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  3: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  4: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 12,
  },
};

export const Card = React.forwardRef<any, CardProps>(
  ({
    children,
    padding = SPACING.lg,
    backgroundColor = COLORS.white,
    elevation = 1,
    onPress,
    pressable = false,
    style,
    ...props
  }, ref) => {
    const cardStyle = StyleSheet.create({
      container: {
        backgroundColor,
        borderRadius: 12,
        padding,
        ...elevationStyles[elevation],
      },
    });

    const containerStyle = [cardStyle.container, style];

    if (pressable || onPress) {
      return (
        <Pressable
          style={({ pressed }) => [
            containerStyle,
            pressed && {
              opacity: 0.8,
            },
          ]}
          onPress={onPress}
          ref={ref}
          {...props}
        >
          {children}
        </Pressable>
      );
    }

    return (
      <View
        ref={ref}
        style={containerStyle}
        {...props}
      >
        {children}
      </View>
    );
  }
);

Card.displayName = 'Card';
