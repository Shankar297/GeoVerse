import { describe, it, expect } from 'vitest';
import { cn } from '../utils/cn';

describe('Utility Functions', () => {
  it('cn merges tailwind classes properly', () => {
    const result = cn('px-2 py-1', 'px-4', { 'bg-red-500': true, 'bg-blue-500': false });
    expect(result).toContain('px-4');
    expect(result).toContain('py-1');
    expect(result).toContain('bg-red-500');
    expect(result).not.toContain('px-2');
  });
});
