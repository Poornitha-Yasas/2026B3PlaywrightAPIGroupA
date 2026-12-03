// Valid baseline payload for creating a seeker account.
export const registerUserSeeker = {
  // Required account credentials and basic profile details.
  email: 'piyumi2594@gmail.com',
  password: 'Test@123',
  role: 'seeker',
  displayName: 'Pi',
  countryCode: 'LK',
  city: 'Kurunegala',
  bio: 'test',
  // Record the terms acceptance required for seeker registration.
  agreementAcceptances: [
    {
      agreementKey: 'seeker_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
  ],
};

// Valid baseline payload for an account with both seeker and professional roles.
export const registerUserBoth = {
  // Required account credentials and basic profile details.
  email: 'piyumicik8789@gmail.com',
  password: 'Test@123',
  role: 'both',
  displayName: 'Piyumi',
  countryCode: 'LK',
  city: 'Kurunegala',
  // Professional profile fields used when registering with both roles.
  workArea: 'Colombo',
  preferredSurroundingAreas: 'Nugegoda',
  bio: 'Test',
  specialtyCategoryIds: [8],
  experienceYears: 4,
  hourlyRate: 677,
  currency: 'LKR',
  serviceLat: 8.2495466,
  serviceLng: 92.5380075,
  serviceRadiusKm: 10,
  // Both role-specific agreements must be accepted for this account.
  agreementAcceptances: [
    {
      agreementKey: 'seeker_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
    {
      agreementKey: 'professional_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
  ],
};

// Validation payloads derived from a valid seeker account with a blank email.
export const registerUserWithBlankEmail = {
  email: '',
  password: 'Test@123',
  role: 'seeker',
  displayName: 'Pi',
  countryCode: 'LK',
  city: 'Kurunegala',
  bio: 'test',
  agreementAcceptances: [
    {
      agreementKey: 'seeker_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
  ],
};

// Validation payloads derived from a valid seeker account with a blank password.
export const registerUserWithBlankPassword = {
  email: 'piyumicik8789@gmail.com',
  password: '',
  role: 'seeker',
  displayName: 'Pi',
  countryCode: 'LK',
  city: 'Kurunegala',
  bio: 'test',
  agreementAcceptances: [
    {
      agreementKey: 'seeker_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
  ],
};

// Malformed email address used to test seeker registration validation.
export const registerUserSeekerWithInvalidEmail = {
  ...registerUserSeeker,
  email: 'not-an-email',
};

// Both-role registration payload with a blank password.
export const registerUserBothWithBlankPassword = {
  ...registerUserBoth,
  password: '',
};

// Both-role registration payload with both required credentials blank.
export const registerUserBothWithBlankEmailAndPassword = {
  ...registerUserBoth,
  email: '',
  password: '',
};

// Verification request with an invalid code; the API should reject it.
export const verifyEmailwithInvalidToken = {
  email: 'piyumick878009@gmail.com',
  code: '833120',
};

// Baseline seeker registration data used to test duplicate-email rejection.
export const verifywithDuplicateEmail = {
  email: 'piyumick8789@gmail.com',
  password: 'Test@123',
  role: 'seeker',
  displayName: 'Piyumi',
  countryCode: 'LK',
  city: 'Kurunegala',
  bio: 'Test',
  agreementAcceptances: [
    {
      agreementKey: 'seeker_terms',
      agreementVersion: 'V1',
      agreed: true,
    },
  ],
};
