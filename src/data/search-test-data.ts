export interface SearchFilterParams {
  q?: string;
  location?: string;
  category?: string;
  parent_category_id?: number | string;
  category_id?: number | string;
  minRating?: number;
  preferred_currency?: string;
  lat?: number;
  lng?: number;
  radius_km?: number;
}

export const searchRequest = (overrides: SearchFilterParams = {}) => ({
  q: 'Plumber',
  ...overrides,
});

export const searchTestData = {
  emptySearch: {
    preferred_currency: 'LKR',
  } satisfies SearchFilterParams,
  noParams: {} satisfies SearchFilterParams,
};
