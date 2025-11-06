export interface Address {
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: 'UK';
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: Address;
  dateOfBirth?: string;
  createdAt: Date | string;
  isProfileComplete: boolean;
}
