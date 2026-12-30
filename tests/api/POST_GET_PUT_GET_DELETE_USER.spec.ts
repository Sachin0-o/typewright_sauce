import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';

const apiKey = process.env.REQRES_API_KEY || process.env.api_key;

if (!apiKey) {
  throw new Error('API key is missing from .env');
}

test.use({
  baseURL: process.env.REQRES_BASE_URL || 'https://reqres.in',
  extraHTTPHeaders: {
    'x-api-key': apiKey,
    'X-Reqres-Env': 'prod'
  }
});

test('Dynamic CRUD Testing', async ({ request }) => {

  const endpoint = '/api/collections/products/records';

  const filePath = path.join(
    __dirname,
    'test-data',
    'record.json'
  );

  // STEP 1: CREATE RECORD (POST)

  const userData = {
    name: 'Sachin',
    price: 100,
    category: 'QA Training',
    in_stock: true
  };

  const postResponse = await request.post(endpoint, {
    data: {
      data: userData
    }
  });

  console.log('POST Status:', postResponse.status());

  expect(postResponse.status()).toBe(201);

  const postBody = await postResponse.json();

  console.log('POST Response:', JSON.stringify(postBody, null, 2));

  // Extract generated ID
  const recordId = postBody.id ?? postBody.data?.id;

  expect(recordId).toBeDefined();

  // Save ID to JSON file
  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  fs.writeFileSync(
    filePath,
    JSON.stringify({ id: recordId }, null, 2)
  );

  console.log('Saved ID:', recordId);


  // STEP 2: READ ID FROM JSON FILE

  const savedData = JSON.parse(
    fs.readFileSync(filePath, 'utf-8')
  );

  const savedId = savedData.id;

  console.log('Extracted ID:', savedId);


  // STEP 3: GET RECORD USING ID

  const getResponse = await request.get(
    `${endpoint}/${savedId}`
  );

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  console.log('GET Response:', JSON.stringify(getBody, null, 2));

  const retrievedRecord = getBody.data;

  expect(retrievedRecord.name).toBe('Sachin');


  // STEP 4: UPDATE RECORD (PUT)

  const updatedData = {
    name: 'Sachin',
    price: 150,
    category: 'QA Training',
    in_stock: true
  };

  const putResponse = await request.put(
    `${endpoint}/${savedId}`,
    {
      data: {
        data: updatedData
      }
    }
  );

  console.log('PUT Status:', putResponse.status());

  expect(putResponse.ok()).toBeTruthy();


  // STEP 5: VERIFY UPDATED RECORD

  const updatedResponse = await request.get(
    `${endpoint}/${savedId}`
  );

  expect(updatedResponse.status()).toBe(200);

  const updatedBody = await updatedResponse.json();

  console.log('Updated Record:', JSON.stringify(updatedBody, null, 2));

  expect(updatedBody.data.price).toBe(150);


  // STEP 6: DELETE RECORD

  const deleteResponse = await request.delete(
    `${endpoint}/${savedId}`
  );

  console.log('DELETE Status:', deleteResponse.status());

  expect(deleteResponse.ok()).toBeTruthy();


  // STEP 7: VERIFY DELETION

  const finalResponse = await request.get(
    `${endpoint}/${savedId}`
  );

  expect(finalResponse.status()).toBe(404);

});