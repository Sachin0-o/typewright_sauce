import{ test, expect} from '@playwright/test'
import 'dotenv/config'
import { stringify } from 'querystring';

test.use({
    baseURL: 'https://reqres.in',
    extraHTTPHeaders:{
        'x-api-key': process.env.api_key || ''
    }
});

test('GET - Retrieve existing user', async ({ request }) => {

  const response = await request.get('/api/users?per_page=12');
  const responseObject = await response.json();
    
  console.log(responseObject);

  expect(responseObject.data[0].id).toBe(1);
  expect(responseObject.data[0].first_name).toBe('George');
  expect(responseObject.data[0].last_name).toBe('Bluth');
});


