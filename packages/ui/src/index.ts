/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Microsoft Teams's node kinds for fancy-flow.
 *
 * Install this on every host. The TypeScript executors live in the js
 * package's `./flow` subpath; PHP and Python hosts run their own and need only
 * this.
 */

export * from "./service.js";
export * from "./kinds/ai-insight-get.js";
export * from "./kinds/ai-insight-list.js";
export * from "./kinds/attendance-record-list.js";
export * from "./kinds/attendance-report-list.js";
export * from "./kinds/meeting-create-or-get.js";
export * from "./kinds/meeting-create.js";
export * from "./kinds/meeting-delete.js";
export * from "./kinds/meeting-find.js";
export * from "./kinds/meeting-get.js";
export * from "./kinds/meeting-update.js";
export * from "./kinds/recording-all-list.js";
export * from "./kinds/recording-get.js";
export * from "./kinds/recording-list.js";
export * from "./kinds/subscription-create.js";
export * from "./kinds/subscription-delete.js";
export * from "./kinds/subscription-renew.js";
export * from "./kinds/transcript-all-list.js";
export * from "./kinds/transcript-get.js";
export * from "./kinds/transcript-list.js";
export * from "./kinds/recording-created.js";
export * from "./kinds/transcript-created.js";

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { microsoftTeamsAiInsightGetKind } from "./kinds/ai-insight-get.js";
import { microsoftTeamsAiInsightListKind } from "./kinds/ai-insight-list.js";
import { microsoftTeamsAttendanceRecordListKind } from "./kinds/attendance-record-list.js";
import { microsoftTeamsAttendanceReportListKind } from "./kinds/attendance-report-list.js";
import { microsoftTeamsMeetingCreateOrGetKind } from "./kinds/meeting-create-or-get.js";
import { microsoftTeamsMeetingCreateKind } from "./kinds/meeting-create.js";
import { microsoftTeamsMeetingDeleteKind } from "./kinds/meeting-delete.js";
import { microsoftTeamsMeetingFindKind } from "./kinds/meeting-find.js";
import { microsoftTeamsMeetingGetKind } from "./kinds/meeting-get.js";
import { microsoftTeamsMeetingUpdateKind } from "./kinds/meeting-update.js";
import { microsoftTeamsRecordingAllListKind } from "./kinds/recording-all-list.js";
import { microsoftTeamsRecordingGetKind } from "./kinds/recording-get.js";
import { microsoftTeamsRecordingListKind } from "./kinds/recording-list.js";
import { microsoftTeamsSubscriptionCreateKind } from "./kinds/subscription-create.js";
import { microsoftTeamsSubscriptionDeleteKind } from "./kinds/subscription-delete.js";
import { microsoftTeamsSubscriptionRenewKind } from "./kinds/subscription-renew.js";
import { microsoftTeamsTranscriptAllListKind } from "./kinds/transcript-all-list.js";
import { microsoftTeamsTranscriptGetKind } from "./kinds/transcript-get.js";
import { microsoftTeamsTranscriptListKind } from "./kinds/transcript-list.js";
import { microsoftTeamsRecordingCreatedTriggerKind } from "./kinds/recording-created.js";
import { microsoftTeamsTranscriptCreatedTriggerKind } from "./kinds/transcript-created.js";

/** Every Microsoft Teams kind, for a host that registers the lot. */
export const MICROSOFT_TEAMS_KINDS: NodeKindDefinition[] = [
  microsoftTeamsAiInsightGetKind,
  microsoftTeamsAiInsightListKind,
  microsoftTeamsAttendanceRecordListKind,
  microsoftTeamsAttendanceReportListKind,
  microsoftTeamsMeetingCreateOrGetKind,
  microsoftTeamsMeetingCreateKind,
  microsoftTeamsMeetingDeleteKind,
  microsoftTeamsMeetingFindKind,
  microsoftTeamsMeetingGetKind,
  microsoftTeamsMeetingUpdateKind,
  microsoftTeamsRecordingAllListKind,
  microsoftTeamsRecordingGetKind,
  microsoftTeamsRecordingListKind,
  microsoftTeamsSubscriptionCreateKind,
  microsoftTeamsSubscriptionDeleteKind,
  microsoftTeamsSubscriptionRenewKind,
  microsoftTeamsTranscriptAllListKind,
  microsoftTeamsTranscriptGetKind,
  microsoftTeamsTranscriptListKind,
  microsoftTeamsRecordingCreatedTriggerKind,
  microsoftTeamsTranscriptCreatedTriggerKind,
];
