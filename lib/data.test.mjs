import assert from 'node:assert/strict';
import test from 'node:test';
import { callTool, listSkills, searchProjects } from './data.mjs';

test('search_projects finds web3 work and lists all without a query', () => {
  assert.ok(searchProjects('web3').length >= 2);
  assert.equal(searchProjects('').length, searchProjects().length);
  assert.equal(searchProjects('no-such-thing-xyz').length, 0);
});

test('list_skills filters by area', () => {
  assert.deepEqual(listSkills('ai').map((s) => s.area), ['ai']);
  assert.ok(listSkills().length > 1);
});

test('callTool returns null for an unknown tool', () => {
  assert.equal(callTool('delete_everything'), null);
  assert.equal(callTool('get_profile').name, 'Karmin');
});
