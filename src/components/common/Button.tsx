import React from 'react';
import {
  Pressable,
  PressableProps,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '@constants/colors';
import { SPACING, TOUCH_TARGET } from '@constants/spacing';

interface ButtonProps extends PressableProps {
  children: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
}

export const Button = React.forwardRef<any, ButtonProps>(
  ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    onPress,
    ...props
  }, ref) => {
    const styles = getStyles(variant, size, disabled);

    return (
      <Pressable
        ref={ref}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={onPress}
        disabled={loading || disabled}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'outline' ? COLORS.primary[600] : COLORS.white}
            size="small"
          />
        ) : (
          <Text style={styles.text}>{children}</Text>
        )}
      </Pressable>
    );
  }
);

Button.displayName = 'Button';

function getStyles(
  variant: string,
  size: string,
  disabled: boolean
) {
  const baseStyles = StyleSheet.create({
    button: {
      minHeight: TOUCH_TARGET,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      opacity: disabled ? 0.5 : 1,
    },
  });

  const variantStyles = {
    primary: StyleSheet.create({
      button: {
        ...baseStyles.button,
        backgroundColor: COLORS.primary[600],
      },
      text: {
        color: COLORS.white,
        fontWeight: '600',
      },
      pressed: {
        backgroundColor: COLORS.primary[700],
      },
    }),
    secondary: StyleSheet.create({
      button: {
        ...baseStyles.button,
        backgroundColor: COLORS.neutral[200],
      },
      text: {
        color: COLORS.neutral[900],
        fontWeight: '600',
      },
      pressed: {
        backgroundColor: COLORS.neutral[300],
      },
    }),
    outline: StyleSheet.create({
      button: {
        ...baseStyles.button,
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: COLORS.primary[600],
      },
      text: {
        color: COLORS.primary[600],
        fontWeight: '600',
      },
      pressed: {
        backgroundColor: COLORS.primary[50],
      },
    }),
    ghost: StyleSheet.create({
      button: {
        ...baseStyles.button,
        backgroundColor: 'transparent',
      },
      text: {
        color: COLORS.primary[600],
        fontWeight: '500',
      },
      pressed: {
        backgroundColor: COLORS.primary[50],
      },
    }),
    danger: StyleSheet.create({
      button: {
        ...baseStyles.button,
        backgroundColor: COLORS.error,
      },
      text: {
        color: COLORS.white,
        fontWeight: '600',
      },
      pressed: {
        backgroundColor: '#d1361f',
      },
    }),
  };

  const sizeStyles = {
    sm: StyleSheet.create({
      button: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        minHeight: 36,
      },
      text: {
        fontSize: 12,
      },
    }),
    md: StyleSheet.create({
      button: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        minHeight: TOUCH_TARGET,
      },
      text: {
        fontSize: 14,
      },
    }),
    lg: StyleSheet.create({
      button: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.md,
        minHeight: 52,
      },
      text: {
        fontSize: 16,
      },
    }),
  };

  const styles = variantStyles[variant as keyof typeof variantStyles] || variantStyles.primary;
  const sizes = sizeStyles[size as keyof typeof sizeStyles] || sizeStyles.md;

  return {
    button: [styles.button, sizes.button],
    text: [styles.text, sizes.text],
    pressed: styles.pressed,
  };
}
