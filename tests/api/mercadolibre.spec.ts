import { expect, test } from '@playwright/test'
import { MercadoLibreClient } from '../../api/MercadoLibreClient'

test('GET departments returns the departments list', async ({ request }) => {
    const client = new MercadoLibreClient(request);
    const response = await client.getDepartments();
    
    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body).toHaveProperty('departments');
    expect(Array.isArray(body.departments)).toBeTruthy();
    expect((body.departments).length).toBeGreaterThan(0);
    
});
