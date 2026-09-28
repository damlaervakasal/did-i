import type { TintName } from '@/theme/colors';

/**
 * Where an activity belongs. `personal` is created automatically for every user and is
 * the one space that can never gain members or be shared.
 */
export type SpaceType = 'personal' | 'private' | 'shared';

export type SpaceRole = 'owner' | 'admin' | 'member';

export type Space = {
  id: string;
  name: string;
  icon: string;
  color: TintName;
  type: SpaceType;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
};

export type SpaceMember = {
  spaceId: string;
  userId: string;
  role: SpaceRole;
  joinedAt: string;
  /** Local display name until profiles live in the backend. */
  name: string;
  /** An invite that has not been accepted yet. */
  pending?: boolean;
};

export function isShared(space: Space): boolean {
  return space.type === 'shared';
}

export function canManageMembers(role: SpaceRole | null): boolean {
  return role === 'owner' || role === 'admin';
}

export function canDeleteSpace(role: SpaceRole | null): boolean {
  return role === 'owner';
}
