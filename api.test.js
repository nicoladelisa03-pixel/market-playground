const test = require('node:test');
const assert = require('node:assert/strict');

test('GET /api/market returns valid market data', async () => {
    const response = await fetch('http://localhost:3000/api/market');
    const market = await response.json();

    assert.equal(response.status, 200);
    assert.equal(market.yesPrice + market.noPrice, 100);
});

test('POST rejects invalid prices', async () => {
    const response = await fetch('http://localhost:3000/api/market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yesPrice: 150 })
    });

    assert.equal(response.status, 400);
});
