import { test, expect } from '@playwright/test';
import 'dotenv/config';

test.use({
  baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
  extraHTTPHeaders: {
    'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
  }
});

test('DELETE - Delete user', async ({ request }) => {

  // Send DELETE request
  const response = await request.delete('/api/users/2');

  // Print status code
  console.log('Status:', response.status());

  // Assertion
  expect(response.status()).toBe(204);

});