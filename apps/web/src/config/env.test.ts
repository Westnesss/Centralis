import { describe, expect, it } from 'vitest';
import { env, normalizeApiUrl } from './env';

describe('normalizeApiUrl', () => {
  it('returns an empty string when the variable is missing', () => {
    expect(normalizeApiUrl(undefined)).toBe('');
    expect(normalizeApiUrl('   ')).toBe('');
  });

  it('removes trailing slashes', () => {
    expect(normalizeApiUrl('https://api.example.com/')).toBe('https://api.example.com');
  });

  it('removes a trailing /api or /api/v1 because the client adds the /api paths', () => {
    expect(normalizeApiUrl('https://api.example.com/api/v1')).toBe('https://api.example.com');
    expect(normalizeApiUrl('https://api.example.com/api/')).toBe('https://api.example.com');
  });

  it('keeps a stage path such as /qa', () => {
    expect(normalizeApiUrl('https://gw.example.com/qa/api')).toBe('https://gw.example.com/qa');
    expect(normalizeApiUrl('https://gw.example.com/qa')).toBe('https://gw.example.com/qa');
  });
});

describe('env', () => {
  it('exposes the institutional domain with a safe default', () => {
    expect(env.allowedDomain.length).toBeGreaterThan(0);
  });
});
