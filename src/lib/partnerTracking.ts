export const PARTNER_REF_STORAGE_KEY = 'ceruti_partner_ref';

export const PARTNER_SCHEDULING_LINKS = {
  neria: 'https://calendar.app.google/WZHTrytLQQ4dzkFN9',
  tauani: 'https://calendar.app.google/BNBLVWbxPkHoQCZF7',
} as const;

export const DEFAULT_SCHEDULING_URL = `https://wa.me/5567981246558?text=${encodeURIComponent(
  'Olá! Gostaria de agendar uma demonstração do Ceruti para a minha empresa. Qual data e horário tem disponível?',
)}`;

type RefStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function getBrowserSessionStorage(): RefStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

export function normalizePartnerRef(rawRef: string | null | undefined): string {
  if (!rawRef) return '';
  return rawRef
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function extractRefFromSearch(search: string): string | null {
  const params = new URLSearchParams(search);
  if (!params.has('ref')) return null;
  return (params.get('ref') ?? '').trim();
}

export function resolveActivePartnerRef(
  search: string,
  storage: RefStorage | null = getBrowserSessionStorage(),
): string {
  const refFromUrl = extractRefFromSearch(search);

  if (refFromUrl !== null) {
    try {
      if (refFromUrl) {
        storage?.setItem(PARTNER_REF_STORAGE_KEY, refFromUrl);
      } else {
        storage?.removeItem(PARTNER_REF_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access failures in restricted environments.
    }
    return refFromUrl;
  }

  try {
    return (storage?.getItem(PARTNER_REF_STORAGE_KEY) ?? '').trim();
  } catch {
    return '';
  }
}

export function getSchedulingUrlForRef(refValue: string | null | undefined): string {
  const normalized = normalizePartnerRef(refValue);

  if (normalized.endsWith('neria')) {
    return PARTNER_SCHEDULING_LINKS.neria;
  }

  if (normalized.endsWith('tauani')) {
    return PARTNER_SCHEDULING_LINKS.tauani;
  }

  return DEFAULT_SCHEDULING_URL;
}
