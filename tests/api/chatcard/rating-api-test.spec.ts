import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';

test.describe('Rating API Tests', () => {
  test('creates a rating for professional 825', async ({ ratingApi }) => {
    const response = await ratingApi.create(825, {
      category_id: 28,
      rating: 5,
      comment: 'mkmk',
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({
      ok: true,
      avg_rating: 5,
      review_count: 1,
    });
  });

  test('rejects a rating without an approved contact request', async ({ ratingApi }) => {
    const response = await ratingApi.create(482, {
      category_id: 10,
      rating: 4,
      comment: 'xsxs',
    });

    expect(response.status()).toBe(403);
    expect(await response.json()).toEqual({
      error: 'you can rate only after an approved contact request',
    });
  });
});
