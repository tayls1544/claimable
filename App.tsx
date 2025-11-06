import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '@constants/colors';
import { RootStackParamList, MainTabParamList, SettlementStackParamList, WalletStackParamList, ProfileStackParamList } from '@types/navigation.types';

// Screens
import SettlementListScreen from '@screens/home/SettlementListScreen';
import SettlementDetailScreen from '@screens/settlement/SettlementDetailScreen';
import EligibilityCheckerScreen from '@screens/eligibility/EligibilityCheckerScreen';
import QuestionFlowScreen from '@screens/eligibility/QuestionFlowScreen';
import EligibilityResultScreen from '@screens/eligibility/EligibilityResultScreen';
import ClaimLetterScreen from '@screens/claim/ClaimLetterScreen';
import ClaimReviewScreen from '@screens/claim/ClaimReviewScreen';
import ClaimSubmitScreen from '@screens/claim/ClaimSubmitScreen';
import WalletScreen from '@screens/wallet/WalletScreen';
import ClaimDetailScreen from '@screens/wallet/ClaimDetailScreen';
import ProfileScreen from '@screens/profile/ProfileScreen';
import ProfileSetupScreen from '@screens/profile/ProfileSetupScreen';
import SettingsScreen from '@screens/profile/SettingsScreen';

SplashScreen.preventAutoHideAsync();

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const SettlementStack = createNativeStackNavigator<SettlementStackParamList>();
const WalletStack = createNativeStackNavigator<WalletStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

function SettlementStackNavigator() {
  return (
    <SettlementStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <SettlementStack.Screen
        name="SettlementList"
        component={SettlementListScreen}
      />
      <SettlementStack.Screen
        name="SettlementDetail"
        component={SettlementDetailScreen}
      />
      <SettlementStack.Screen
        name="EligibilityChecker"
        component={EligibilityCheckerScreen}
      />
      <SettlementStack.Screen
        name="QuestionFlow"
        component={QuestionFlowScreen}
      />
      <SettlementStack.Screen
        name="EligibilityResult"
        component={EligibilityResultScreen}
      />
      <SettlementStack.Screen
        name="ClaimLetter"
        component={ClaimLetterScreen}
      />
      <SettlementStack.Screen
        name="ClaimReview"
        component={ClaimReviewScreen}
      />
      <SettlementStack.Screen
        name="ClaimSubmit"
        component={ClaimSubmitScreen}
      />
    </SettlementStack.Navigator>
  );
}

function WalletStackNavigator() {
  return (
    <WalletStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <WalletStack.Screen
        name="Wallet"
        component={WalletScreen}
      />
      <WalletStack.Screen
        name="ClaimDetail"
        component={ClaimDetailScreen}
      />
    </WalletStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <ProfileStack.Screen
        name="Profile"
        component={ProfileScreen}
      />
      <ProfileStack.Screen
        name="ProfileSetup"
        component={ProfileSetupScreen}
      />
      <ProfileStack.Screen
        name="Settings"
        component={SettingsScreen}
      />
    </ProfileStack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary[600],
        tabBarInactiveTintColor: COLORS.neutral[400],
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.neutral[200],
          borderTopWidth: 1,
          paddingBottom: 4,
        },
      }}
    >
      <Tab.Screen
        name="SettlementStack"
        component={SettlementStackNavigator}
        options={{
          tabBarLabel: 'Settlements',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="WalletStack"
        component={WalletStackNavigator}
        options={{
          tabBarLabel: 'Wallet',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [appIsReady, setAppIsReady] = React.useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Keep the splash screen visible while we load resources
        // Any asynchronous operations here (e.g., loading fonts, data)
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <RootStack.Screen
            name="MainTabs"
            component={MainTabNavigator}
          />
        </RootStack.Navigator>
      </NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
    </SafeAreaProvider>
  );
}
