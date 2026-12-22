import { test, expect } from '@playwright/test';
import 'dotenv/config';

test.use({
  baseURL: 'https://reqres.in',
  extraHTTPHeaders: {
    'x-api-key': process.env.api_key || ''
  }
});

test('DELETE - Delete user', async ({ request }) => {

  const response = await request.delete('/api/users/2');

  console.log('Status:', response.status());

  expect(response.status()).toBe(204);

});

test('DELETE - Delete same user twice', async ({ request }) => {

  // First DELETE request
  const response1 = await request.delete('/api/users/2');

  console.log('First DELETE:', response1.status());

  expect(response1.status()).toBe(204);

  // Second DELETE request
  const response2 = await request.delete('/api/users/2');

  console.log('Second DELETE:', response2.status());

  expect(response2.status()).toBe(204);

});

