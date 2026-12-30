import{test, expect} from '@playwright/test'
import'dotenv/config'

test.use({
    baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
    extraHTTPHeaders:{
        'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
    }

})

test('POST - Create a user', async ({ request }) => {

  // Data we want to send
  const userData = {
    name: 'Sachin',
    job: 'QA Engineer'
  };

  // Send POST request
  const response = await request.post('/api/users', {
    data: userData
  });

  // Print status code
  console.log('Status:', response.status());

  // Read JSON response
  const body = await response.json();

  // Print response
  console.log('Response:', JSON.stringify(body, null, 2));

  // Assertions
  expect(response.status()).toBe(201);
  expect(body.name).toBeDefined();
  expect(body.job).toBeDefined();
  expect(body.id).toBeDefined();
  expect(body.createdAt).toBeDefined();

});


test('Invalid data', async ({ request }) => {
  const invalidData = '{ invalid json }';

  const response = await request.post('/api/users', {
    headers: {
      'content-type': 'application/json'
    },
    data: invalidData
  });

  console.log('status', response.status());
  console.log('Response', await response.text());

  expect(response.status()).toBe(400);
});