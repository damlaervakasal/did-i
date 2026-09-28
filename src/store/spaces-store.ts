import { create } from 'zustand';

import { USER_DISPLAY_NAME } from '@/constants/app';
import type { Space, SpaceMember, SpaceRole } from '@/features/spaces/types';
import { persist, persistConfig } from '@/store/persist';

/** Stand-in until profiles come from the backend. */
export const LOCAL_USER_ID = 'local-user';
export const PERSONAL_SPACE_ID = 'personal';

const now = new Date().toISOString();

const personalSpace: Space = {
  id: PERSONAL_SPACE_ID,
  name: 'Personal',
  icon: 'account',
  color: 'lavender',
  type: 'personal',
  ownerId: LOCAL_USER_ID,
  createdAt: now,
  updatedAt: now,
};

type SpacesState = {
  items: Space[];
  members: SpaceMember[];
  activeSpaceId: string;
  setActiveSpace: (spaceId: string) => void;
  createSpace: (input: Omit<Space, 'createdAt' | 'updatedAt' | 'ownerId'>) => void;
  renameSpace: (spaceId: string, name: string) => void;
  deleteSpace: (spaceId: string) => void;
  inviteMember: (spaceId: string, name: string, userId?: string) => void;
  removeMember: (spaceId: string, userId: string) => void;
  setMemberRole: (spaceId: string, userId: string, role: SpaceRole) => void;
};

export const useSpacesStore = create<SpacesState>()(
  persist(
    (set, get) => ({
      items: [personalSpace],
      members: [],
      activeSpaceId: PERSONAL_SPACE_ID,

      setActiveSpace: (activeSpaceId) => set({ activeSpaceId }),

      createSpace: (input) =>
        set((state) => {
          const stamp = new Date().toISOString();
          const space: Space = {
            ...input,
            ownerId: LOCAL_USER_ID,
            createdAt: stamp,
            updatedAt: stamp,
          };
          const owner: SpaceMember[] =
            space.type === 'shared'
              ? [
                  {
                    spaceId: space.id,
                    userId: LOCAL_USER_ID,
                    role: 'owner',
                    joinedAt: stamp,
                    name: USER_DISPLAY_NAME,
                  },
                ]
              : [];
          return {
            items: [...state.items, space],
            members: [...state.members, ...owner],
            activeSpaceId: space.id,
          };
        }),

      renameSpace: (spaceId, name) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === spaceId ? { ...item, name, updatedAt: new Date().toISOString() } : item,
          ),
        })),

      deleteSpace: (spaceId) =>
        set((state) => {
          // Personal is the home for everything else; it can never be removed.
          if (spaceId === PERSONAL_SPACE_ID) {
            return state;
          }
          return {
            items: state.items.filter((item) => item.id !== spaceId),
            members: state.members.filter((member) => member.spaceId !== spaceId),
            activeSpaceId:
              state.activeSpaceId === spaceId ? PERSONAL_SPACE_ID : state.activeSpaceId,
          };
        }),

      inviteMember: (spaceId, name, userId) =>
        set((state) => {
          const space = state.items.find((item) => item.id === spaceId);
          if (!space || space.type !== 'shared') {
            return state;
          }
          const id = userId ?? `invite-${Date.now()}`;
          if (state.members.some((member) => member.spaceId === spaceId && member.userId === id)) {
            return state;
          }
          return {
            members: [
              ...state.members,
              {
                spaceId,
                userId: id,
                role: 'member' as SpaceRole,
                joinedAt: new Date().toISOString(),
                name,
                pending: true,
              },
            ],
          };
        }),

      removeMember: (spaceId, userId) =>
        set((state) => ({
          members: state.members.filter(
            (member) => !(member.spaceId === spaceId && member.userId === userId),
          ),
        })),

      setMemberRole: (spaceId, userId, role) =>
        set((state) => ({
          members: state.members.map((member) =>
            member.spaceId === spaceId && member.userId === userId ? { ...member, role } : member,
          ),
        })),
    }),
    persistConfig('spaces', {
      version: 1,
      partialize: (state) => ({
        items: state.items,
        members: state.members,
        activeSpaceId: state.activeSpaceId,
      }),
      // Personal is seeded, not created, so a stored list that somehow lacks it (or
      // points at a space that was since deleted) is repaired on the way in.
      merge: (persisted, current) => {
        const stored = persisted as Partial<SpacesState> | undefined;
        const items = stored?.items?.length ? stored.items : [personalSpace];
        const withPersonal = items.some((item) => item.id === PERSONAL_SPACE_ID)
          ? items
          : [personalSpace, ...items];
        const activeSpaceId =
          stored?.activeSpaceId && withPersonal.some((item) => item.id === stored.activeSpaceId)
            ? stored.activeSpaceId
            : PERSONAL_SPACE_ID;
        return { ...current, items: withPersonal, members: stored?.members ?? [], activeSpaceId };
      },
    }),
  ),
);

export function useActiveSpace(): Space {
  const items = useSpacesStore((state) => state.items);
  const activeSpaceId = useSpacesStore((state) => state.activeSpaceId);
  return items.find((item) => item.id === activeSpaceId) ?? personalSpace;
}

export function useSpaceMembers(spaceId: string): SpaceMember[] {
  return useSpacesStore((state) => state.members).filter((member) => member.spaceId === spaceId);
}

export function useCurrentRole(spaceId: string): SpaceRole | null {
  const space = useSpacesStore((state) => state.items).find((item) => item.id === spaceId);
  const members = useSpacesStore((state) => state.members);
  if (!space) {
    return null;
  }
  if (space.ownerId === LOCAL_USER_ID) {
    return 'owner';
  }
  return (
    members.find((member) => member.spaceId === spaceId && member.userId === LOCAL_USER_ID)?.role ??
    null
  );
}

export function memberCount(members: SpaceMember[], spaceId: string): number {
  return members.filter((member) => member.spaceId === spaceId).length;
}
