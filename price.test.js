const test = require('node:test');
const assert = require('node:assert/strict');

const { calculateNoPrice } = require('./price');

test('YES price of 42 should return NO price of 58', () => {
    const result = calculateNoPrice(42);
    assert.equal(result, 58);
});

test('YES price of 0 should return NO price of 100', () => {
    assert.equal(calculateNoPrice(0), 100);
});

test('YES price of 100 should return NO price of 0', () => {
    assert.equal(calculateNoPrice(100), 0);
});
