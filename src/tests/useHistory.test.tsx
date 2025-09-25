import { renderHook, act } from '@testing-library/react';
import { useHistory } from '@/hooks/useHistory';
import { it, expect, vi, beforeEach } from 'vitest';

// Simple localStorage shim for jsdom
beforeEach(() => {
  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => {
      store[k] = v;
    },
    removeItem: (k: string) => {
      delete store[k];
    },
    clear: () => {
      Object.keys(store).forEach((k) => delete store[k]);
    },
    key: (i: number) => Object.keys(store)[i] ?? null,
    length: 0,
  } as unknown as Storage);
});

it('adds, removes and undoes history items', () => {
  const { result } = renderHook(() => useHistory(3));
  act(() => result.current.add('Kyiv'));
  act(() => result.current.add('London'));
  expect(result.current.items.map((i) => i.city)).toEqual(['London', 'Kyiv']);

  const id = result.current.items[0].id;
  act(() => result.current.remove(id));
  expect(result.current.items.map((i) => i.city)).toEqual(['Kyiv']);

  act(() => result.current.undo());
  expect(result.current.items[0].city).toBe('London');
});
