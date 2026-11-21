    import { ApiClient } from '../client/api-client';

    export interface FilterParams {
        q?: string;
        category?: string;
        parent_category_id?: number;
        category_id?: number;
        minRating?: number;
        preferred_currency?: string;
        lat?: number;
        lng?: number;
        radius_km?: number;
    }

    export class FilterApi {
        constructor(private readonly client: ApiClient) { }

        async searchPros(params: FilterParams, options: { auth?: boolean; allowHttpErrors?: boolean } = {}) {
            const query = new URLSearchParams();
            if (params.q !== undefined) query.append('q', params.q);
            if (params.category !== undefined) query.append('category', params.category);
            if (params.parent_category_id !== undefined) query.append('parent_category_id', String(params.parent_category_id));
            if (params.category_id !== undefined) query.append('category_id', String(params.category_id));
            if (params.minRating !== undefined) query.append('minRating', String(params.minRating));
            if (params.preferred_currency) query.append('preferred_currency', params.preferred_currency);
            if (params.lat !== undefined) query.append('lat', String(params.lat));
            if (params.lng !== undefined) query.append('lng', String(params.lng));
            if (params.radius_km !== undefined) query.append('radius_km', String(params.radius_km));

            const url = query.toString() ? `pros?${query.toString()}`: 'pros';
            return this.client.get(url, { auth: true, ...options });
        }
    }
