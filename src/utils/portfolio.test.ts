import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  validateContactForm,
  buildMailtoUrl,
  CONTACT_LIMITS,
} from './portfolio';
import { PROJECTS } from '../data/portfolioData';

test('filterProjects returns all projects for All category', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects narrows down to Computer Vision projects only', () => {
  const result = filterProjects(PROJECTS, 'Computer Vision');
  assert.ok(result.length >= 2);
  assert.ok(result.every((item) => item.category === 'Computer Vision'));
});

test('filterProjects narrows down to Mobile & Web real GitHub repositories', () => {
  const result = filterProjects(PROJECTS, 'Mobile & Web');
  assert.equal(result.length, 2);
  assert.ok(result.every((item) => item.isDirectRepo));
});

test('validateContactForm rejects empty fields with field-level errors', () => {
  const res = validateContactForm({ name: '  ', email: '', message: '' });
  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.message);
});

test('validateContactForm rejects invalid email and oversized inputs', () => {
  const res = validateContactForm({
    name: 'A'.repeat(CONTACT_LIMITS.maxName + 1),
    email: 'not-an-email',
    message: 'B'.repeat(CONTACT_LIMITS.maxMessage + 1),
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.message);
});

test('validateContactForm accepts valid contact submissions', () => {
  const res = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    message: 'Interested in collaborating on a PyTorch computer vision prototype.',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('buildMailtoUrl encodes subject and body safely', () => {
  const url = buildMailtoUrl('sitijbiswal@gmail.com', {
    name: 'Sitij Fan',
    email: 'fan@example.com',
    message: 'Hello & welcome!',
  });
  assert.ok(url.startsWith('mailto:sitijbiswal@gmail.com?subject='));
  assert.ok(url.includes('Portfolio%20inquiry%20from%20Sitij%20Fan'));
  assert.ok(url.includes('Hello%20%26%20welcome!'));
});
