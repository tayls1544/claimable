import React from 'react';
import { View, StyleSheet, Text, ScrollView, FlatList } from 'react-native';
import { WalletScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Card } from '@components/common/Card';
import { Badge } from '@components/common/Badge';
import { mockClaims } from '@data/mockClaims';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { formatCurrency } from '@utils/formatCurrency';
import { formatDateRelative } from '@utils/formatDate';

const WalletScreen: React.FC<WalletScreenProps> = ({ navigation }) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.md,
    },
    subtitle: {
      fontSize: 13,
      color: COLORS.neutral[500],
      marginBottom: SPACING.lg,
    },
    claimCard: {
      marginBottom: SPACING.md,
    },
    claimHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: SPACING.md,
    },
    settlementName: {
      fontSize: 16,
      fontWeight: '700',
      color: COLORS.neutral[900],
      flex: 1,
    },
    payoutAmount: {
      fontSize: 16,
      fontWeight: '700',
      color: COLORS.success,
    },
    claimMeta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: SPACING.sm,
    },
    date: {
      fontSize: 12,
      color: COLORS.neutral[500],
    },
  });

  const renderClaim = ({ item }: { item: typeof mockClaims[0] }) => (
    <Card
      elevation={1}
      style={styles.claimCard}
      pressable
      onPress={() => navigation.navigate('ClaimDetail', { claimId: item.id })}
    >
      <View style={styles.claimHeader}>
        <Text style={styles.settlementName}>{item.settlement.name}</Text>
        <Text style={styles.payoutAmount}>{formatCurrency(item.estimatedPayout)}</Text>
      </View>
      <View style={styles.claimMeta}>
        <Text style={styles.date}>
          Submitted {formatDateRelative(item.createdAt)}
        </Text>
        <Badge text={item.status.replace(/_/g, ' ')} variant="info" size="sm" />
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header title="Wallet" showBack={false} />
      <View style={styles.content}>
        <Text style={styles.title}>Your Claims</Text>
        <Text style={styles.subtitle}>Track all your submissions and payouts</Text>

        <FlatList
          data={mockClaims}
          renderItem={renderClaim}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default WalletScreen;
