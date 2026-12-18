import { test, expect } from '@playwright/test';

test('GET users returns 200', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.email).toContain('@');
});

test('POST creates a post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'Playwright', body: 'API testing', userId: 1 },
  });
  expect(response.status()).toBe(201);
});
