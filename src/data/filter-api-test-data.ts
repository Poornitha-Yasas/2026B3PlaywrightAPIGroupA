
import type { FilterParams } from '../services/filter-api';

export const filterApiTestData = {

    keywords: 'Plumbing',
    parentCategoryId: 46,
    parentCategory: 'Home & Office Services',
    minRating: 4,
    preferredCurrency: 'LKR',
    lat: 6.9306215,
    lng: 79.9112625,
    radiusKm: 9,


    combined: {
        q: 'Plumbing',
        parent_category_id: 46,
        minRating: 4,
        preferred_currency: 'USD',
        lat: 6.9306215,
        lng: 79.9112625,
        radius_km: 8,
    } satisfies FilterParams,

    friend: {
        keyword: 'Study Buddy',
        parentCategory: 'Friend',
        parentId: 9,
        categoryId: 10,
    },
};

export const filterNegativeTestData = [
    {
        "id": "FP-N01",
        pending: 'Specify whether ratings below zero must be rejected or treated as unset.',
        "name": "negative minimum rating",
        "params": {
            "minRating": -1
        }
    },
    {
        "id": "FP-N02",
        pending: 'Specify whether ratings above five must be rejected or produce no matches.',
        "name": "rating above maximum",
        "params": {
            "minRating": 6
        }
    },
    {
        "id": "FP-N03",
        pending: 'Specify whether a negative radius must be rejected or disable distance filtering.',
        "name": "negative radius",
        "params": {
            "lat": 6.9306215,
            "lng": 79.9112625,
            "radius_km": -5
        }
    },
    {
        "id": "FP-N04",
        expected: 'default',
        "name": "zero radius",
        "params": {
            "lat": 6.9306215,
            "lng": 79.9112625,
            "radius_km": 0
        }
    },
    {
        "id": "FP-N05",
        pending: 'Specify whether out-of-range latitude must be rejected, ignored, or produce no matches with a radius.',
        "name": "latitude above range",
        "params": {
            "lat": 200,
            "lng": 79.9112625
        }
    },
    {
        "id": "FP-N06",
        pending: 'Specify whether out-of-range longitude must be rejected, ignored, or produce no matches with a radius.',
        "name": "longitude below range",
        "params": {
            "lat": 6.9306215,
            "lng": -200
        }
    },
    {
        "id": "FP-N07",
        expected: 'empty',
        "name": "unknown category",
        "params": {
            "parent_category_id": 999999
        }
    },
    {
        "id": "FP-N09",
        pending: 'Specify allowed currencies and how unsupported values or missing exchange rates are handled.',
        "name": "unsupported currency",
        "params": {
            "preferred_currency": "XYZ"
        }
    },
    {
        "id": "FP-N10",
        expected: 'default',
        "name": "missing longitude",
        "params": {
            "lat": 6.9306215,
            "radius_km": 9
        }
    },
    {
        "id": "FP-N11",
        expected: 'default',
        "name": "missing latitude",
        "params": {
            "lng": 79.9112625,
            "radius_km": 9
        }
    },
    {
        "id": "FP-N12",
        expected: 'default',
        "name": "explicit empty keyword",
        "params": {
            "q": ""
        }
    },
    {
        "id": "FP-N13",
        expected: 'empty',
        "name": "special characters",
        "params": {
            "q": "@#$%"
        }
    }
] satisfies Array<{ id: string; name: string; params: FilterParams; pending?: string; expected?: 'default' | 'empty' }>;

export const filterNoMatchKeyword = 'fp_no_match_7c0fb942b2154a50a64e';
