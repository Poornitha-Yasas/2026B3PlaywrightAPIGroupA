import { ApiClient } from '../client/api-client';

// Describes the registration data accepted by this service.
// The property names here use TypeScript camelCase; the API request below
// converts them to the snake_case names expected by the server.
type RegisterUserData = {
  // Required details for every new account.
  email: string;
  password: string;
  role: string;
  displayName: string;
  countryCode: string;
  city: string;
  bio: string;

  // Additional professional details. These are only sent when provided.
  workArea?: string;
  preferredSurroundingAreas?: string;
  specialtyCategoryIds?: number[];
  experienceYears?: number;
  hourlyRate?: number;
  currency?: string;
  serviceLat?: number;
  serviceLng?: number;
  serviceRadiusKm?: number;

  // Terms and policy agreements accepted during registration.
  agreementAcceptances: {
    agreementKey: string;
    agreementVersion: string;
    agreed: boolean;
  }[];
};

export class RegisterApi {
  // Receive the shared HTTP client so requests use the project's common
  // base URL, headers, and error handling.
  constructor(private readonly client: ApiClient) { }

  // Confirm a user's email with the verification code they received.
  async verifyEmail(verification: { email: string; code: string }) {
    return this.client.post('auth/verify-email', verification);
  }

  // Create a user account by sending registration data to the API.
  async registerUser(user: RegisterUserData) {
    // Map the service's TypeScript object to the server's expected JSON shape.
    return this.client.post('auth/register', {
      email: user.email,
      password: user.password,
      role: user.role,
      display_name: user.displayName,
      country_code: user.countryCode,
      city: user.city,
      bio: user.bio,

      // Include optional professional fields only when they were supplied.
      // This avoids sending undefined values or irrelevant fields for a role.
      ...(user.workArea !== undefined && { work_area: user.workArea }),
      ...(user.preferredSurroundingAreas !== undefined && {
        preferred_surrounding_areas: user.preferredSurroundingAreas,
      }),
      ...(user.specialtyCategoryIds !== undefined && {
        specialty_category_ids: user.specialtyCategoryIds,
      }),
      ...(user.experienceYears !== undefined && { experience_years: user.experienceYears }),
      ...(user.hourlyRate !== undefined && { hourly_rate: user.hourlyRate }),
      ...(user.currency !== undefined && { currency: user.currency }),
      ...(user.serviceLat !== undefined && { service_lat: user.serviceLat }),
      ...(user.serviceLng !== undefined && { service_lng: user.serviceLng }),
      ...(user.serviceRadiusKm !== undefined && { service_radius_km: user.serviceRadiusKm }),

      // Translate every agreement from camelCase to the API's snake_case.
      agreement_acceptances: user.agreementAcceptances.map((acceptance) => ({
        agreement_key: acceptance.agreementKey,
        agreement_version: acceptance.agreementVersion,
        agreed: acceptance.agreed,
      })),
    });
  }
}
