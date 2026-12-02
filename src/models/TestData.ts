export interface TestCaseRecord<T = Record<string, unknown>> {
  test_id?: string;
  tc_id?: string;
  tcId?: string;
  data: T[];
}

export interface ProfileTestData {
  [key: string]: unknown;
  role?: string;
  displayName?: string;
  profileImage?: string;
  gender?: string;
  countryCode?: string;
  city?: string;
  bio?: string;
  profileUpdateMessage?: string;
  stepDelayMs?: number;
  [key: `tag${string}`]: unknown;
}

export interface AuthenticationTestData {
  loginEmail?: string;
  loginPassword?: string;
  greetingText?: string;
}
