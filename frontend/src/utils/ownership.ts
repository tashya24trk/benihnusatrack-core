import type { User } from '../types';

function normalize(value?: string | null): string {
  return (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function formatReceiverIdentity(user: Pick<User, 'organization' | 'name'>): string {
  return `${user.organization} (${user.name})`;
}

export function formatRegulatorIdentity(user: Pick<User, 'organization' | 'name'>): string {
  return `${user.organization} - ${user.name}`;
}

/**
 * Memeriksa apakah nilai currentOwner sesuai dengan akun yang sedang login.
 * Mendukung format "{organization} ({name})", "{name} ({organization})",
 * "{organization} - {name}", maupun kecocokan langsung nama / organisasi.
 */
export function isOwnedByUser(owner: string | undefined | null, user: User | null): boolean {
  if (!owner || !user) return false;
  const target = normalize(owner);
  if (!target) return false;

  const org = normalize(user.organization);
  const name = normalize(user.name);

  const candidates = [
    `${org} (${name})`,
    `${name} (${org})`,
    `${org} - ${name}`,
    `${name} - ${org}`,
    org,
    name,
    normalize(user.email),
    normalize(user.id),
  ].filter(Boolean);

  return candidates.includes(target);
}
