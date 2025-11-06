import React from 'react';
import { View, StyleSheet, Text, ScrollView, Switch } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Card } from '@components/common/Card';
import { Button } from '@components/common/Button';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Settings'>;

const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(true);
  const [biometric, setBiometric] = React.useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
    },
    section: {
      marginBottom: SPACING.lg,
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: '700',
      color: COLORS.neutral[500],
      marginBottom: SPACING.md,
      textTransform: 'uppercase',
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      borderBottomColor: COLORS.neutral[200],
      borderBottomWidth: 1,
    },
    settingLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.neutral[900],
    },
    settingDescription: {
      fontSize: 12,
      color: COLORS.neutral[500],
      marginTop: SPACING.xs,
    },
    button: {
      marginTop: SPACING.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Settings" showBack={true} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notifications</Text>
            <Card elevation={1} style={{ padding: 0 }}>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Claim Updates</Text>
                  <Text style={styles.settingDescription}>
                    Get notified when your claims update
                  </Text>
                </View>
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{
                    false: COLORS.neutral[300],
                    true: COLORS.primary[500],
                  }}
                  thumbColor={COLORS.white}
                />
              </View>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Security</Text>
            <Card elevation={1} style={{ padding: 0 }}>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Biometric Login</Text>
                  <Text style={styles.settingDescription}>
                    Use face ID or fingerprint
                  </Text>
                </View>
                <Switch
                  value={biometric}
                  onValueChange={setBiometric}
                  trackColor={{
                    false: COLORS.neutral[300],
                    true: COLORS.primary[500],
                  }}
                  thumbColor={COLORS.white}
                />
              </View>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Card elevation={1}>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>App Version</Text>
                <Text style={styles.settingLabel}>1.0.0</Text>
              </View>
            </Card>
          </View>

          <Button
            variant="danger"
            size="lg"
            onPress={() => navigation.navigate('Profile')}
            style={styles.button}
          >
            Log Out
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
