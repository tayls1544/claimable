import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Input } from '@components/common/Input';
import { Button } from '@components/common/Button';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileSetup'>;

const ProfileSetupScreen: React.FC<Props> = ({ navigation }) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
      paddingTop: SPACING.xl,
    },
    button: {
      marginTop: SPACING.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Edit Profile" showBack={true} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Input
          label="First Name"
          placeholder="John"
          required
        />
        <Input
          label="Last Name"
          placeholder="Smith"
          required
        />
        <Input
          label="Email"
          placeholder="john@example.com"
          required
          keyboardType="email-address"
        />
        <Input
          label="Phone"
          placeholder="07700 900000"
          keyboardType="phone-pad"
        />
        <Input
          label="Address"
          placeholder="123 High Street"
          required
        />
        <Input
          label="City"
          placeholder="London"
          required
        />
        <Input
          label="Postcode"
          placeholder="SW1A 1AA"
          required
        />

        <Button
          variant="primary"
          size="lg"
          onPress={() => navigation.goBack()}
          style={styles.button}
        >
          Save Changes
        </Button>
      </ScrollView>
    </View>
  );
};

export default ProfileSetupScreen;
