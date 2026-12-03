const assert = require('node:assert/strict');
const { test } = require('node:test');
const app = require('../app');

test('API responds correctly and summarizes the latest application log', async () => {
  const server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const rootResponse = await fetch(`${baseUrl}/`);
    assert.equal(rootResponse.status, 200);
    assert.equal((await rootResponse.json()).message, 'API de manejo de logs activa.');

    const usersResponse = await fetch(`${baseUrl}/users`);
    assert.equal(usersResponse.status, 200);
    assert.equal((await usersResponse.json()).length, 3);

    const userResponse = await fetch(`${baseUrl}/users/2`, {
      headers: { 'X-Session-Id': 'node-test-session' }
    });
    assert.equal(userResponse.status, 200);
    assert.equal((await userResponse.json()).id, 2);

    const invalidIdResponse = await fetch(`${baseUrl}/users/abc`);
    assert.equal(invalidIdResponse.status, 400);

    const simulatedErrorResponse = await fetch(`${baseUrl}/users/99`);
    assert.equal(simulatedErrorResponse.status, 500);

    const missingRouteResponse = await fetch(`${baseUrl}/route-inexistente`);
    assert.equal(missingRouteResponse.status, 404);

    const summaryResponse = await fetch(`${baseUrl}/logs/resumen`);
    assert.equal(summaryResponse.status, 200);
    const summary = await summaryResponse.json();
    assert.ok(summary.INFO >= 1);
    assert.ok(summary.HTTP >= 1);
    assert.ok(summary.DEBUG >= 1);
    assert.ok(summary.WARN >= 1);
    assert.ok(summary.ERROR >= 1);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});