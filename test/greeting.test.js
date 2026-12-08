import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting } from '../src/greeting.js';

test('greets a name', () => {
  assert.equal(greeting('Ada'), 'Hello, Ada!');
});

test('greets everyone when no name is given', () => {
  assert.equal(greeting(''), 'Hello, everyone!');
  assert.equal(greeting(), 'Hello, everyone!');
});
