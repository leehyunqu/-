const test = require('node:test');
const assert = require('node:assert/strict');
const { formatDuration } = require('./duration.cjs');

for (const [seconds, expected] of [
  [0, '00:00:00'],
  [59, '00:00:59'],
  [60, '00:01:00'],
  [3599, '00:59:59'],
  [3600, '01:00:00'],
  [3661, '01:01:01'],
  [360000, '100:00:00'],
]) {
  test(seconds + ' seconds', () => {
    assert.equal(formatDuration(seconds), expected);
  });
}

test('rejects invalid durations', () => {
  for (const value of [-1, 0.5, '60', NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => formatDuration(value), RangeError);
  }
});
