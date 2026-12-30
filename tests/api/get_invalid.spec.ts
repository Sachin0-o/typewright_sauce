import{test,expect} from '@playwright/test'
import 'dotenv/config'
import { stringify } from 'node:querystring';


test.use({
    baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
    extraHTTPHeaders:{
        'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
    }
});

test('GET - Invalid retrieval of user data', async ({ request }) => {

    const response = await request.get('/api/users?page=5');

    console.log(await response.json());

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.page).toBe(5);

    expect(body.data).toEqual([]);

    expect(body.data).toHaveLength(0);

});