import React from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  Text,
  StyleSheet,
} from 'react-native';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
}

export const Input = React.forwardRef<any, InputProps>(
  ({
    label,
    error,
    helperText,
    required,
    style,
    ...props
  }, ref) => {
    const styles = StyleSheet.create({
      container: {
        marginBottom: SPACING.md,
      },
      label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.neutral[900],
        marginBottom: SPACING.sm,
      },
      required: {
        color: COLORS.error,
      },
      input: {
        borderWidth: 1,
        borderColor: error ? COLORS.error : COLORS.neutral[300],
        borderRadius: 8,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        fontSize: 16,
        color: COLORS.neutral[900],
        minHeight: 44,
      },
      helperText: {
        fontSize: 12,
        color: error ? COLORS.error : COLORS.neutral[500],
        marginTop: SPACING.xs,
      },
    });

    return (
      <View style={styles.container}>
        {label && (
          <Text style={styles.label}>
            {label}
            {required && <Text style={styles.required}> *</Text>}
          </Text>
        )}
        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor={COLORS.neutral[400]}
          {...props}
        />
        {(error || helperText) && (
          <Text style={styles.helperText}>
            {error || helperText}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
