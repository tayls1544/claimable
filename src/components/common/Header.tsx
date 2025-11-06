import React from 'react';
import { View, Text, Pressable, StyleSheet, ViewProps } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface HeaderProps extends ViewProps {
  title: string;
  showBack?: boolean;
  rightAction?: () => void;
  rightActionLabel?: string;
  backgroundColor?: string;
}

export const Header = React.forwardRef<any, HeaderProps>(
  ({
    title,
    showBack = true,
    rightAction,
    rightActionLabel,
    backgroundColor = COLORS.white,
    style,
    ...props
  }, ref) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const handleBack = () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    };

    const styles = StyleSheet.create({
      container: {
        backgroundColor,
        paddingHorizontal: SPACING.lg,
        paddingTop: insets.top + SPACING.md,
        paddingBottom: SPACING.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomColor: COLORS.neutral[100],
        borderBottomWidth: 1,
      },
      titleSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
      },
      backButton: {
        marginRight: SPACING.md,
        padding: SPACING.sm,
      },
      title: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.neutral[900],
      },
      rightButton: {
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
      },
      rightButtonText: {
        color: COLORS.primary[600],
        fontWeight: '600',
        fontSize: 14,
      },
    });

    return (
      <View
        ref={ref}
        style={[styles.container, style]}
        {...props}
      >
        <View style={styles.titleSection}>
          {showBack && (
            <Pressable
              style={styles.backButton}
              onPress={handleBack}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={COLORS.neutral[900]}
              />
            </Pressable>
          )}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        {rightAction && (
          <Pressable
            style={styles.rightButton}
            onPress={rightAction}
          >
            <Text style={styles.rightButtonText}>
              {rightActionLabel || 'Done'}
            </Text>
          </Pressable>
        )}
      </View>
    );
  }
);

Header.displayName = 'Header';
