import { test, expect } from '@playwright/test';
import 'dotenv/config';

test.use({
  baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
  extraHTTPHeaders: {
    'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
  }
});

test('PUT - Update user details', async ({ request }) => {

  // Updated user data
  const updatedData = {
    name: 'Sachin',
    job: 'Senior QA Engineer'
  };

  // Send PUT request
  const response = await request.put('/api/users/2', {
    data: updatedData
  });

  // Print status
  console.log('Status:', response.status());

  // Extract JSON response
  const body = await response.json();

  // Print response
  console.log('Response:', JSON.stringify(body, null, 2));

  // Assertions
  expect(response.status()).toBe(200);
  expect(body.name).toBe('Sachin');
  expect(body.job).toBe('Senior QA Engineer');
  expect(body.updatedAt).toBeDefined();

});