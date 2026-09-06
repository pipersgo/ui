import { describe, expect, it } from 'vitest';

function add(a: number, b: number): number {
  return a + b;
}

describe('add', () => {
  it('should add two numbers', () => {
    const result = add(2, 3);
    expect(result).toBe(5);
  });
});
