'use strict';

const assert = require('assert');
const request = require('supertest');
const app = require('../../server/app');

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ✗ ${name}`);
    console.log(`    ${err.message}`);
    failed++;
  }
}

async function run() {
  console.log('server/app.test.js');

  await test('GET /health returns 200', async () => {
    const res = await request(app).get('/health');
    assert.strictEqual(res.status, 200);
  });

  await test('GET /health returns { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    assert.deepStrictEqual(res.body, { status: 'ok' });
  });

  await test('GET /health returns application/json', async () => {
    const res = await request(app).get('/health');
    assert.ok(res.headers['content-type'].includes('application/json'));
  });

  await test('GET /nonexistent returns 404', async () => {
    const res = await request(app).get('/nonexistent');
    assert.strictEqual(res.status, 404);
  });

  console.log(`\nPassed: ${passed}`);
  console.log(`Failed: ${failed}`);
  process.exit(failed > 0 ? 1 : 0);
}

run();
