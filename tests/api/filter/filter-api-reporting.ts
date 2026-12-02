import { STATUS_CODES } from 'node:http';
import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';
import { envConfig } from '../../../src/config/env.config';
import type { FilterApi, FilterParams } from '../../../src/services/filter-api';

export async function reportFilterSearch(
    api: FilterApi,
    operation: string,
    params: FilterParams,
    options: { auth?: boolean; pendingValidation?: boolean } = {},
) {
    const { preferred_currency, ...filters } = params;
    const query = preferred_currency ? { ...filters, preferred_currency } : filters;
    const endpoint = new URL('pros', envConfig.BASE_URL).pathname;
    const response = await test.step(`Send GET ${endpoint} for ${operation}`, async () => {
        await test.info().attach(`${operation} request`, {
            body: JSON.stringify({ method: 'GET', endpoint, query }, null, 2),
            contentType: 'application/json',
        });
        try {
            // Keep the response available for reporting before checking the expected status.
            return await api.searchPros(params, { auth: options.auth ?? true, allowHttpErrors: true });
        } catch {
            throw new Error('GET pros failed before an HTTP response was available.');
        }
    });

    const status = response.status();
    const statusDescription = STATUS_CODES[status];
    const httpStatus = `HTTP ${status} ${statusDescription ?? ''}`.trim();
    const json = await test.step(`Record ${httpStatus} for ${operation}`, async () => {
        const parsed = await response.json().then(
            body => ({ valid: true as const, body }),
            () => ({ valid: false as const }),
        );
        const body = parsed.valid ? parsed.body : undefined;
        const isArray = Array.isArray(body);
        const jsonShape = isArray ? 'array' : body === null ? 'null' : typeof body;
        await test.info().attach(`${operation} response`, {
            body: JSON.stringify({
                status,
                statusDescription,
                shape: parsed.valid ? jsonShape : 'invalid JSON',
                resultCount: isArray ? body.length : undefined,
                error: response.ok() ? undefined : httpStatus,
            }, null, 2),
            contentType: 'application/json',
        });
        return parsed;
    });

    await test.step(`Verify HTTP status for ${operation} (received ${status})`, () => {
        if (options.pendingValidation) {
            expect(status).toBeGreaterThanOrEqual(200);
            expect(status).toBeLessThan(500);
            expect(status).not.toBe(429);
        } else {
            expect(status).toBe(200);
        }
    });
    if (!json.valid) {
        throw new Error(`GET pros returned invalid JSON (${httpStatus}).`);
    }
    return { body: json.body, status };
}
