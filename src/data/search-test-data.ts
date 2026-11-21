export interface SearchFilterParams {
  category?: string;
  parent_category_id?: number | string;
  category_id?: number | string;
  preferred_currency?: string;
}

export const searchTestData = {
  // Scenario: Search field is left completely empty
  emptySearch: {
    preferred_currency: 'LKR', // Default currency sent when search is empty
  },

  // Scenario: Completely empty query (no parameters at all)
  noParams: {},
};