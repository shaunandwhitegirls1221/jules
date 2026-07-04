const test = require('node:test');
const assert = require('node:assert');
const { fetchData } = require('./fetcher');

test('fetchData successfully fetches data', async (t) => {
  const originalFetch = global.fetch;
  const mockData = { id: 1, name: 'Test' };

  global.fetch = async (url) => {
    assert.strictEqual(url, 'https://api.example.com/data');
    return {
      ok: true,
      json: async () => mockData
    };
  };

  try {
    const data = await fetchData('https://api.example.com/data');
    assert.deepStrictEqual(data, mockData);
  } finally {
    global.fetch = originalFetch;
  }
});

test('fetchData throws error on failed response', async (t) => {
  const originalFetch = global.fetch;

  global.fetch = async (url) => {
    return {
      ok: false
    };
  };

  try {
    await assert.rejects(
      async () => await fetchData('https://api.example.com/error'),
      { name: 'Error', message: 'Network response was not ok' }
    );
  } finally {
    global.fetch = originalFetch;
  }
});
