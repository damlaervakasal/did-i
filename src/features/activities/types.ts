import type { TintName } from '@/theme/colors';

import type { ActivityIconFamily } from './icons/types';

export type ActivityKind = 'did-i' | 'last-time';

export type ActivityIconFamilyName = ActivityIconFamily;

/** Vector icon name from the activity icon catalog (or a migrated legacy id). */
export type ActivityIconName = string;

/**
 * What the user is tracking. An activity never stores whether it is "done" — that is
 * always derived from its completions, so the full history survives and the same shape
 * works later for shared activities.
 */
export type Activity = {
  id: string;
  /** Which space this activity lives in. Personal activities never leave the owner. */
  spaceId: string;
  title: string;
  kind: ActivityKind;
  iconFamily: ActivityIconFamilyName;
  iconName: string;
  iconColor: TintName;
  confirmationLabel: string;
  /**
   * An optional description of the thing itself — "the big one by the window". This is
   * not a record of doing it: what happened on a given day lives on a Completion.
   */
  note?: string;
  /** Optional reference photo of the thing being tracked, for the same reason. */
  photoUri?: string;
  reminder?: ActivityReminder;
  createdBy: string;
  createdAt: string;
};

export type ActivityReminder = {
  enabled: boolean;
  /** 24h local time, 'HH:mm'. */
  time: string;
};

export type CompletionAttachmentType = 'photo' | 'audio';

export type CompletionAttachment = {
  id: string;
  type: CompletionAttachmentType;
  uri: string;
  /** Seconds, for voice attachments. */
  duration?: number;
};

/**
 * A single "I did it" moment. Text, photos and voice are optional details of the
 * moment rather than separate records.
 */
export type Completion = {
  id: string;
  activityId: string;
  completedAt: string;
  /** Reserved for shared activities; null means the current user. */
  completedBy?: string | null;
  text?: string | null;
  attachments?: CompletionAttachment[];
};
