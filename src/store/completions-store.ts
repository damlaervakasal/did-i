import { create } from 'zustand';

import type { Completion, CompletionAttachment } from '@/features/activities/types';
import { persist, persistConfig } from '@/store/persist';

type CompletionsState = {
  items: Completion[];
  addCompletion: (completion: Completion) => void;
  updateCompletion: (id: string, patch: Partial<Omit<Completion, 'id' | 'activityId'>>) => void;
  removeCompletion: (id: string) => void;
  removeForActivity: (activityId: string) => void;
  addDetails: (completionId: string, text: string, attachments: CompletionAttachment[]) => void;
  addAttachment: (completionId: string, attachment: CompletionAttachment) => void;
  removeAttachment: (completionId: string, attachmentId: string) => void;
};

export const useCompletionsStore = create<CompletionsState>()(
  persist(
    (set) => ({
      items: [],

      addCompletion: (completion) =>
        set((state) => ({ items: [completion, ...state.items] })),

      updateCompletion: (id, patch) =>
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),

      removeCompletion: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

      removeForActivity: (activityId) =>
        set((state) => ({ items: state.items.filter((item) => item.activityId !== activityId) })),

      addDetails: (completionId, text, attachments) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === completionId
              ? {
                  ...item,
                  text: text || item.text,
                  attachments: [...(item.attachments ?? []), ...attachments],
                }
              : item,
          ),
        })),

      addAttachment: (completionId, attachment) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === completionId
              ? { ...item, attachments: [...(item.attachments ?? []), attachment] }
              : item,
          ),
        })),

      removeAttachment: (completionId, attachmentId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === completionId
              ? {
                  ...item,
                  attachments: (item.attachments ?? []).filter((entry) => entry.id !== attachmentId),
                }
              : item,
          ),
        })),
    }),
    persistConfig('completions', {
      version: 1,
      partialize: (state) => ({ items: state.items }),
    }),
  ),
);
