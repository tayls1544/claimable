import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { ProfileScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Card } from '@components/common/Card';
import { Button } from '@components/common/Button';
import { mockUserProfile } from '@data/mockUserProfile';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
      paddingTop: SPACING.xl,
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
    button: {
      marginVertical: SPACING.sm,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Profile" showBack={false} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <Card elevation={1}>
              <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>
                  {mockUserProfile.firstName} {mockUserProfile.lastName}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{mockUserProfile.email}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Phone</Text>
                <Text style={styles.value}>{mockUserProfile.phone}</Text>
              </View>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Address</Text>
            <Card elevation={1}>
              {mockUserProfile.address && (
                <>
                  <View style={styles.row}>
                    <Text style={styles.label}>Address</Text>
                    <Text style={styles.value}>{mockUserProfile.address.line1}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>City</Text>
                    <Text style={styles.value}>{mockUserProfile.address.city}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>Postcode</Text>
                    <Text style={styles.value}>{mockUserProfile.address.postcode}</Text>
                  </View>
                </>
              )}
            </Card>
          </View>

          <Button
            variant="secondary"
            size="lg"
            onPress={() => navigation.navigate('ProfileSetup')}
            style={styles.button}
          >
            Edit Profile
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onPress={() => navigation.navigate('Settings')}
            style={styles.button}
          >
            Settings
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
