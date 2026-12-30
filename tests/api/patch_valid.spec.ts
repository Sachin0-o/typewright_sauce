import{test,expect} from '@playwright/test'
import 'dotenv/config'
import { stringify } from 'node:querystring';


test.use({
    baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
    extraHTTPHeaders:{
        'x-api-key': process.env.REQRES_API_KEY || process.env.api_key || ''
    }
});

test('PATCH - Update user job', async ({ request }) => {

  const updatedData = {
    job: 'QA Automation Engineer'
  };

  const response = await request.patch('/api/users/2', {
    data: updatedData
  });

  console.log('Status:', response.status());

  const body = await response.json();

  console.log('Response:', body);

  expect(response.status()).toBe(200);
  expect(body.job).toBe('QA Automation Engineer');
  expect(body.updatedAt).toBeDefined();

});