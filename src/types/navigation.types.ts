import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};

export type MainTabParamList = {
  SettlementStack: NavigatorScreenParams<SettlementStackParamList>;
  WalletStack: NavigatorScreenParams<WalletStackParamList>;
  ProfileStack: NavigatorScreenParams<ProfileStackParamList>;
};

export type SettlementStackParamList = {
  SettlementList: undefined;
  SettlementDetail: { settlementId: string };
  EligibilityChecker: { settlementId: string };
  QuestionFlow: { settlementId: string };
  EligibilityResult: { settlementId: string; estimatedPayout: number; isEligible: boolean };
  ClaimLetter: { settlementId: string };
  ClaimReview: { settlementId: string; claimId: string };
  ClaimSubmit: { claimId: string };
};

export type WalletStackParamList = {
  Wallet: undefined;
  ClaimDetail: { claimId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  ProfileSetup: undefined;
  Settings: undefined;
};

export type SettlementListScreenProps = NativeStackScreenProps<
  SettlementStackParamList,
  'SettlementList'
>;

export type SettlementDetailScreenProps = NativeStackScreenProps<
  SettlementStackParamList,
  'SettlementDetail'
>;

export type EligibilityCheckerScreenProps = NativeStackScreenProps<
  SettlementStackParamList,
  'EligibilityChecker'
>;

export type WalletScreenProps = NativeStackScreenProps<
  WalletStackParamList,
  'Wallet'
>;

export type ProfileScreenProps = NativeStackScreenProps<
  ProfileStackParamList,
  'Profile'
>;
