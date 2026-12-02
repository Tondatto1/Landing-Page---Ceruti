import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SCHEDULING_URL,
  PARTNER_REF_STORAGE_KEY,
  PARTNER_SCHEDULING_LINKS,
  getSchedulingUrlForRef,
  resolveActivePartnerRef,
} from './partnerTracking';

function createMemoryStorage(initial: Record<string, string> = {}) {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

describe('partnerTracking', () => {
  it('returns Neria calendar link when ref is exactly or ends with "neria"', () => {
    expect(getSchedulingUrlForRef('neria')).toBe(PARTNER_SCHEDULING_LINKS.neria);
    expect(getSchedulingUrlForRef('Neria')).toBe(PARTNER_SCHEDULING_LINKS.neria);
    expect(getSchedulingUrlForRef('parceira-neria')).toBe(PARTNER_SCHEDULING_LINKS.neria);
    expect(getSchedulingUrlForRef('  lp_NÉRIA  ')).toBe(PARTNER_SCHEDULING_LINKS.neria);
  });

  it('returns Tauane calendar link when ref is exactly or ends with "tauane"', () => {
    expect(getSchedulingUrlForRef('tauane')).toBe(PARTNER_SCHEDULING_LINKS.tauane);
    expect(getSchedulingUrlForRef('Tauane')).toBe(PARTNER_SCHEDULING_LINKS.tauane);
    expect(getSchedulingUrlForRef('agro_tauane')).toBe(PARTNER_SCHEDULING_LINKS.tauane);
    expect(getSchedulingUrlForRef('  parceira-TAUANE ')).toBe(PARTNER_SCHEDULING_LINKS.tauane);
  });

  it('falls back to default WhatsApp scheduling URL when ref is absent or unknown', () => {
    expect(getSchedulingUrlForRef(null)).toBe(DEFAULT_SCHEDULING_URL);
    expect(getSchedulingUrlForRef('')).toBe(DEFAULT_SCHEDULING_URL);
    expect(getSchedulingUrlForRef('google')).toBe(DEFAULT_SCHEDULING_URL);
    expect(getSchedulingUrlForRef('neria-teste')).toBe(DEFAULT_SCHEDULING_URL);
  });

  it('persists ?ref= in sessionStorage and recovers it across clean URL navigation', () => {
    const storage = createMemoryStorage();

    const first = resolveActivePartnerRef('?ref=neria', storage);
    expect(first).toBe('neria');
    expect(storage.getItem(PARTNER_REF_STORAGE_KEY)).toBe('neria');
    expect(getSchedulingUrlForRef(first)).toBe(PARTNER_SCHEDULING_LINKS.neria);

    const navigatedBack = resolveActivePartnerRef('', storage);
    expect(navigatedBack).toBe('neria');
    expect(getSchedulingUrlForRef(navigatedBack)).toBe(PARTNER_SCHEDULING_LINKS.neria);
  });

  it('overrides stored ref when a new ?ref= parameter arrives and clears on empty ?ref=', () => {
    const storage = createMemoryStorage({ [PARTNER_REF_STORAGE_KEY]: 'neria' });

    const switched = resolveActivePartnerRef('?utm_source=ig&ref=campanha-tauane', storage);
    expect(switched).toBe('campanha-tauane');
    expect(getSchedulingUrlForRef(switched)).toBe(PARTNER_SCHEDULING_LINKS.tauane);

    const cleared = resolveActivePartnerRef('?ref=', storage);
    expect(cleared).toBe('');
    expect(storage.getItem(PARTNER_REF_STORAGE_KEY)).toBeNull();
    expect(getSchedulingUrlForRef(cleared)).toBe(DEFAULT_SCHEDULING_URL);
  });

  it('wires dynamic ?ref= schedulingUrl into the LP scheduling CTA', () => {
    const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    expect(appSource).toContain('resolveActivePartnerRef(location.search)');
    expect(appSource).toContain('getSchedulingUrlForRef(activeRef)');
    expect(appSource).toContain('href={schedulingUrl}');
    expect(appSource).toContain('AGENDAR DEMONSTRAÇÃO');
  });
});
