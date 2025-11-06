import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { WalletStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Card } from '@components/common/Card';
import { mockClaims } from '@data/mockClaims';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { formatCurrency } from '@utils/formatCurrency';
import { formatDate } from '@utils/formatDate';

type Props = NativeStackScreenProps<WalletStackParamList, 'ClaimDetail'>;

const ClaimDetailScreen: React.FC<Props> = ({ route }) => {
  const { claimId } = route.params;
  const claim = mockClaims.find(c => c.id === claimId);

  if (!claim) {
    return (
      <View style={styles.container}>
        <Header title="Claim Not Found" showBack={true} />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
    },
    section: {
      marginBottom: SPACING.xl,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.md,
      textTransform: 'uppercase',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: SPACING.sm,
    },
    label: {
      fontSize: 13,
      color: COLORS.neutral[600],
    },
    value: {
      fontSize: 13,
      fontWeight: '600',
      color: COLORS.neutral[900],
    },
    timelineItem: {
      flexDirection: 'row',
      marginBottom: SPACING.lg,
    },
    dot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: COLORS.primary[600],
      marginRight: SPACING.md,
      marginTop: 4,
    },
    timelineContent: {
      flex: 1,
    },
    timelineDate: {
      fontSize: 12,
      color: COLORS.neutral[500],
      marginBottom: SPACING.xs,
    },
    timelineTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.neutral[900],
    },
  });

  return (
    <View style={styles.container}>
      <Header title={claim.settlement.name} showBack={true} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Claim Details</Text>
            <Card elevation={1}>
              <View style={styles.row}>
                <Text style={styles.label}>Claim ID</Text>
                <Text style={styles.value}>{claim.id}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Status</Text>
                <Text style={styles.value}>{claim.status.replace(/_/g, ' ')}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Estimated Payout</Text>
                <Text style={[styles.value, { color: COLORS.success }]}>
                  {formatCurrency(claim.estimatedPayout)}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Submitted</Text>
                <Text style={styles.value}>{formatDate(claim.createdAt)}</Text>
              </View>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Claim Timeline</Text>
            {claim.timeline.map((event) => (
              <View key={event.id} style={styles.timelineItem}>
                <View style={styles.dot} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineDate}>{formatDate(event.date)}</Text>
                  <Text style={styles.timelineTitle}>{event.title}</Text>
                  <Text style={styles.label}>{event.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({});

export default ClaimDetailScreen;
