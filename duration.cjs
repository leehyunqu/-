function formatDuration(seconds) {
  if (!Number.isSafeInteger(seconds) || seconds < 0) {
    throw new RangeError('Expected a non-negative safe integer');
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return [hours, minutes, seconds % 60]
    .map(value => String(value).padStart(2, '0'))
    .join(':');
}

module.exports = { formatDuration };
