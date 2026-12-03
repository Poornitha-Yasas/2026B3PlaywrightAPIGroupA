import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';
import {
  registerUserSeeker,
  registerUserBoth,
  registerUserWithBlankEmail,
  registerUserWithBlankPassword,
  registerUserSeekerWithInvalidEmail,
  registerUserBothWithBlankPassword,
  registerUserBothWithBlankEmailAndPassword,
  verifyEmailwithInvalidToken,
  verifywithDuplicateEmail,
} from '../../../src/data/register-api-test-data';

// Successful registration scenarios for seeker accounts.
test.describe('Register API Tests for Seeker Role', () => {
  test('Register a new user with seeker role', async ({ registerApi }) => {
    // Copy the shared valid data and use a unique email for this test run.
    const user = {
      ...registerUserSeeker,
      email: `user-${Date.now()}@example.com`,
    };
    // Call the registration endpoint through the custom fixture.
    const response = await registerApi.registerUser(user);

    // Expect 201 Created when the seeker account is registered successfully.
    expect(response.status()).toBe(201);

    // Check that the response contains the registered user's email.
    const body = await response.json();
    expect(body.email).toBeTruthy();
  });
});

// Successful registration scenarios for users with both roles.
test.describe('Register API Tests for Both Role', () => {
  test('Register a new user with both role', async ({ registerApi }) => {
    // Use a unique email so the test can be run repeatedly.
    const user = {
      ...registerUserBoth,
      email: `user-${Date.now()}@example.com`,
    };
    const response = await registerApi.registerUser(user);

    // Expect 201 Created when the account with both roles is registered successfully.
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.email).toBeTruthy();
  });
});

// Invalid seeker inputs should be rejected by the registration endpoint.
test.describe('Register API Validation Tests', () => {
  test('Reject seeker registration with an invalid email', async ({ registerApi }) => {
    const response = await registerApi.registerUser(registerUserSeekerWithInvalidEmail);

    // Expect 400 Bad Request or 422 Unprocessable Content for an invalid email.
    expect([400, 422]).toContain(response.status());
  });

  test('Reject registration when email is blank', async ({ registerApi }) => {
    const response = await registerApi.registerUser(registerUserWithBlankEmail);

    // Expect 400 Bad Request or 422 Unprocessable Content for a blank email.
    expect([400, 422]).toContain(response.status());
  });

  test('Reject registration when password is blank', async ({ registerApi }) => {
    const response = await registerApi.registerUser(registerUserWithBlankPassword);

    // Expect 400 Bad Request or 422 Unprocessable Content for a blank password.
    expect([400, 422]).toContain(response.status());
  });
});

// Validate inputs specific to accounts with both roles.
test.describe('Register API Validation Tests for Both Role', () => {
  test('Reject both-role registration with a blank password', async ({ registerApi }) => {
    const response = await registerApi.registerUser(registerUserBothWithBlankPassword);

    // Expect 400 Bad Request or 422 Unprocessable Content for a blank password.
    expect([400, 422]).toContain(response.status());
  });

  test('Reject both-role registration when email and password are blank', async ({ registerApi }) => {
    const response = await registerApi.registerUser(registerUserBothWithBlankEmailAndPassword);

    // Expect 400 Bad Request or 422 Unprocessable Content when both credentials are blank.
    expect([400, 422]).toContain(response.status());
  });
});

// Invalid email verification details should not verify an account.
test.describe('Email Verification Tests', () => {
  test('Reject email verification with an invalid token', async ({ registerApi }) => {
    const response = await registerApi.verifyEmail(verifyEmailwithInvalidToken);

    // Expect 400 Bad Request or 422 Unprocessable Content for an invalid verification code.
    expect([400, 422]).toContain(response.status());
  });
});

// Ensure registering the same email twice is rejected.
test.describe('Duplicate Email Registration Tests', () => {
  test('Reject registration with a duplicate email', async ({ registerApi }) => {
    // Use a fresh email so this test does not rely on account state from
    // previous runs.
    const user = {
      ...verifywithDuplicateEmail,
      email: `duplicate-${Date.now()}@example.com`,
    };

    // First registration establishes the email as an existing account.
    const firstResponse = await registerApi.registerUser(user);
    // Expect 201 Created for the initial registration.
    expect(firstResponse.status()).toBe(201);

    // The same payload should be rejected on a second registration attempt.
    const duplicateResponse = await registerApi.registerUser(user);
    // Expect 400, 409 Conflict, or 422 when the email is already registered.
    expect([400, 409, 422]).toContain(duplicateResponse.status());
  });
});
