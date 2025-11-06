import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = 'default',
  size = 'md',
}) => {
  const variantStyles = {
    success: {
      backgroundColor: '#d1fae5',
      color: '#047857',
    },
    warning: {
      backgroundColor: '#fef3c7',
      color: '#92400e',
    },
    error: {
      backgroundColor: '#fee2e2',
      color: '#991b1b',
    },
    info: {
      backgroundColor: '#dbeafe',
      color: '#0c4a6e',
    },
    default: {
      backgroundColor: COLORS.neutral[200],
      color: COLORS.neutral[700],
    },
  };

  const sizeStyles = {
    sm: {
      paddingHorizontal: SPACING.sm,
      paddingVertical: SPACING.xs,
      fontSize: 11,
    },
    md: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      fontSize: 12,
    },
  };

  const style = variantStyles[variant];
  const size_style = sizeStyles[size];

  const styles = StyleSheet.create({
    container: {
      backgroundColor: style.backgroundColor,
      borderRadius: 6,
      paddingHorizontal: size_style.paddingHorizontal,
      paddingVertical: size_style.paddingVertical,
      alignSelf: 'flex-start',
    },
    text: {
      color: style.color,
      fontSize: size_style.fontSize,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};
