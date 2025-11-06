import { UserProfile } from '@types/user.types';

export const mockUserProfile: UserProfile = {
  id: 'user-001',
  firstName: 'John',
  lastName: 'Smith',
  email: 'john.smith@example.com',
  phone: '07700 900000',
  address: {
    line1: '123 High Street',
    line2: 'Flat 2',
    city: 'London',
    postcode: 'SW1A 1AA',
    country: 'UK',
  },
  dateOfBirth: '1980-05-15',
  createdAt: '2024-06-01',
  isProfileComplete: true,
};
