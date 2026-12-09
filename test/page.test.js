import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test } from 'node:test';
import { greeting } from '../public/greeting.js';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const moduleScript = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
assert.ok(moduleScript, 'page has a module script');
const executableScript = moduleScript.replace("import { greeting } from './greeting.js';", '');

function renderGreeting(search) {
  let renderedText;
  vm.runInNewContext(executableScript, {
    URLSearchParams,
    window: { location: { search } },
    document: {
      getElementById(id) {
        return {
          set textContent(value) {
            if (id === 'greeting') renderedText = value;
          },
        };
      },
    },
    fetch: () => Promise.resolve({ json: () => Promise.resolve({}) }),
    greeting,
  });
  return renderedText;
}

test('page greets the supplied name from the query string', () => {
  assert.equal(renderGreeting('?name=Ada%20Lovelace'), 'Hello, Ada Lovelace!');
});

test('page greets everyone when the query name is absent or unusable', () => {
  assert.equal(renderGreeting(''), 'Hello, everyone!');
  assert.equal(renderGreeting('?name='), 'Hello, everyone!');
  assert.equal(renderGreeting('?name=%20%20'), 'Hello, everyone!');
});
