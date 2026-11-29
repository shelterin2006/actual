import type { SyncedPrefs } from '@actual-app/core/types/prefs';
import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useFormat } from './useFormat';

const mockPrefs = vi.hoisted((): { values: SyncedPrefs } => ({ values: {} }));

vi.mock('./useSyncedPref', () => ({
  useSyncedPref: (name: keyof SyncedPrefs) => [mockPrefs.values[name], vi.fn()],
}));

describe('useFormat', () => {
  it('reads and shows amounts ×100 in a currency without decimals', () => {
    mockPrefs.values = { defaultCurrencyCode: 'JPY' };
    const format = renderHook(() => useFormat()).result.current;

    expect(format(150000, 'financial')).toBe('‪¥‬1,500');
    expect(format.forEdit(150000)).toBe('1,500');
    expect(format.fromEdit('1500')).toBe(150000);
    expect(format.fromEdit(format.forEdit(150050))).toBe(150050);
  });

  it('formats and edits Vietnamese đồng with period grouping and a suffix', () => {
    mockPrefs.values = {
      defaultCurrencyCode: 'VND',
      numberFormat: 'dot-comma',
      hideFraction: 'true',
      currencySymbolPosition: 'after',
      currencySpaceBetweenAmountAndSymbol: 'true',
    };
    const format = renderHook(() => useFormat()).result.current;

    expect(format(150_000_000, 'financial')).toBe('1.500.000\u202F₫');
    expect(format(-150_000_000, 'financial')).toBe('-1.500.000\u202F₫');
    expect(format.forEdit(150_000_000)).toBe('1.500.000');
    expect(format.fromEdit('1.500.000 ₫')).toBe(150_000_000);
    expect(format.fromEdit('1.500.000 + 500.000')).toBe(200_000_000);
  });
});
