import { describe, it, expect } from 'vitest';
import { portfolioConfig } from '@/lib/config';

describe('portfolioConfig', () => {
  it('has required fields', () => {
    expect(portfolioConfig.name).toBeTypeOf('string');
    expect(portfolioConfig.name).toBe("Alejandro Olivares Escapa");
    expect(portfolioConfig.email).toMatch(/@/);
    expect(portfolioConfig.github).toBe("https://github.com/AlejandroEscapa");
  });
});
