import { expect, request, test } from '@playwright/test';
import { envConfig } from '../../../src/config/env.config';
import { professionalTestData } from '../../../src/data/professional-test-data';
import { ProfessionalApi } from '../../../src/services/professional-api';

test.describe('Professional API Tests', () => {
  test('Get professional details by ID', async () => {
    const context = await request.newContext({ baseURL: envConfig.BASE_URL });

    try {
      const professionalApi = new ProfessionalApi(context);
      const response = await professionalApi.getById(professionalTestData.id);

      expect([200, 304]).toContain(response.status());

      if (response.status() === 200) {
        const body = await response.json();
        expect(body).toMatchObject(professionalTestData.expected);
        expect(body.specialties).toEqual(
          expect.arrayContaining([
            expect.objectContaining(professionalTestData.specialty),
          ])
        );
      }
    } finally {
      await context.dispose();
    }
  });
});
