import{test,expect} from '@playwright/test'
import 'dotenv/config'
import { stringify } from 'node:querystring';


test.use({
    baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
    extraHTTPHeaders:{
        'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
    }
});

test('PUT - Update user with invalid data', async ({ request }) => {

  const invalidData = {
    name: 12345,
    job: true
  };

  const response = await request.put('/api/users/2', {
    data: invalidData
  });

  console.log('Status:', response.status());

  console.log('Response:', await response.text());

  expect([400, 422]).toContain(response.status());
});