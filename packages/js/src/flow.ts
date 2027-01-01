/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ + triggers/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ + triggers/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Microsoft Teams's node kinds with their TypeScript executors attached — for
 * hosts that EXECUTE on TS.
 *
 * The authoring surface in @particle-academy/microsoft-teams-ui carries no
 * executor: the editor is React on every host, so a PHP or Python project
 * installs the ui package and never this one.
 */

import type { NodeExecutor, NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import {
  idempotencyKeyFor,
  NO_IDEMPOTENCY_KEY_WARNING,
  resolveConnection,
  triggerEvent,
  type RequestedMode,
} from "@particle-academy/fancy-connector-core";
import { MICROSOFT_TEAMS } from "./service.js";

import {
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
} from "@particle-academy/microsoft-teams-ui";

import { microsoftTeamsAiInsightGet } from "./actions/ai-insight-get.js";
import { microsoftTeamsAiInsightList } from "./actions/ai-insight-list.js";
import { microsoftTeamsAttendanceRecordList } from "./actions/attendance-record-list.js";
import { microsoftTeamsAttendanceReportList } from "./actions/attendance-report-list.js";
import { microsoftTeamsMeetingCreateOrGet } from "./actions/meeting-create-or-get.js";
import { microsoftTeamsMeetingCreate } from "./actions/meeting-create.js";
import { microsoftTeamsMeetingDelete } from "./actions/meeting-delete.js";
import { microsoftTeamsMeetingFind } from "./actions/meeting-find.js";
import { microsoftTeamsMeetingGet } from "./actions/meeting-get.js";
import { microsoftTeamsMeetingUpdate } from "./actions/meeting-update.js";
import { microsoftTeamsRecordingAllList } from "./actions/recording-all-list.js";
import { microsoftTeamsRecordingGet } from "./actions/recording-get.js";
import { microsoftTeamsRecordingList } from "./actions/recording-list.js";
import { microsoftTeamsSubscriptionCreate } from "./actions/subscription-create.js";
import { microsoftTeamsSubscriptionDelete } from "./actions/subscription-delete.js";
import { microsoftTeamsSubscriptionRenew } from "./actions/subscription-renew.js";
import { microsoftTeamsTranscriptAllList } from "./actions/transcript-all-list.js";
import { microsoftTeamsTranscriptGet } from "./actions/transcript-get.js";
import { microsoftTeamsTranscriptList } from "./actions/transcript-list.js";
import { MICROSOFT_TEAMS_RECORDING_CREATED } from "./triggers/recording-created.js";
import { MICROSOFT_TEAMS_TRANSCRIPT_CREATED } from "./triggers/transcript-created.js";

export const microsoftTeamsAiInsightGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsAiInsightGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams ai_insight_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsAiInsightListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsAiInsightList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams ai_insight_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsAttendanceRecordListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsAttendanceRecordList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams attendance_record_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsAttendanceReportListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsAttendanceReportList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams attendance_report_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingCreateOrGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingCreateOrGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_create_or_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingDeleteExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingDelete({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_delete ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingFindExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingFind({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_find ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsMeetingUpdateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsMeetingUpdate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams meeting_update ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsRecordingAllListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsRecordingAllList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams recording_all_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsRecordingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsRecordingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams recording_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsRecordingListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsRecordingList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams recording_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsSubscriptionCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsSubscriptionCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams subscription_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsSubscriptionDeleteExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsSubscriptionDelete({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams subscription_delete ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsSubscriptionRenewExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsSubscriptionRenew({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams subscription_renew ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsTranscriptAllListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsTranscriptAllList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams transcript_all_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsTranscriptGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsTranscriptGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams transcript_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsTranscriptListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await microsoftTeamsTranscriptList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `microsoft_teams transcript_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const microsoftTeamsRecordingCreatedTriggerExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});
  const connection = resolveConnection({
    service: MICROSOFT_TEAMS.service,
    operation: "recording_created",
    sandbox: MICROSOFT_TEAMS.sandbox,
    baseUrls: MICROSOFT_TEAMS.baseUrls,
    requires: MICROSOFT_TEAMS.requires,
    connectionId: typeof config.connection === "string" ? config.connection : null,
    requested: typeof config.mode === "string" ? (config.mode as RequestedMode) : null,
  });

  const event = triggerEvent(MICROSOFT_TEAMS_RECORDING_CREATED, connection, ctx.inputs?.in, config);

  return { __port: "out", value: event };
};

export const microsoftTeamsTranscriptCreatedTriggerExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});
  const connection = resolveConnection({
    service: MICROSOFT_TEAMS.service,
    operation: "transcript_created",
    sandbox: MICROSOFT_TEAMS.sandbox,
    baseUrls: MICROSOFT_TEAMS.baseUrls,
    requires: MICROSOFT_TEAMS.requires,
    connectionId: typeof config.connection === "string" ? config.connection : null,
    requested: typeof config.mode === "string" ? (config.mode as RequestedMode) : null,
  });

  const event = triggerEvent(MICROSOFT_TEAMS_TRANSCRIPT_CREATED, connection, ctx.inputs?.in, config);

  return { __port: "out", value: event };
};

/** The kinds a TypeScript host registers. */
export const MICROSOFT_TEAMS_RUNNABLE_KINDS: NodeKindDefinition[] = [
  { ...microsoftTeamsAiInsightGetKind, executor: microsoftTeamsAiInsightGetExecutor },
  { ...microsoftTeamsAiInsightListKind, executor: microsoftTeamsAiInsightListExecutor },
  { ...microsoftTeamsAttendanceRecordListKind, executor: microsoftTeamsAttendanceRecordListExecutor },
  { ...microsoftTeamsAttendanceReportListKind, executor: microsoftTeamsAttendanceReportListExecutor },
  { ...microsoftTeamsMeetingCreateOrGetKind, executor: microsoftTeamsMeetingCreateOrGetExecutor },
  { ...microsoftTeamsMeetingCreateKind, executor: microsoftTeamsMeetingCreateExecutor },
  { ...microsoftTeamsMeetingDeleteKind, executor: microsoftTeamsMeetingDeleteExecutor },
  { ...microsoftTeamsMeetingFindKind, executor: microsoftTeamsMeetingFindExecutor },
  { ...microsoftTeamsMeetingGetKind, executor: microsoftTeamsMeetingGetExecutor },
  { ...microsoftTeamsMeetingUpdateKind, executor: microsoftTeamsMeetingUpdateExecutor },
  { ...microsoftTeamsRecordingAllListKind, executor: microsoftTeamsRecordingAllListExecutor },
  { ...microsoftTeamsRecordingGetKind, executor: microsoftTeamsRecordingGetExecutor },
  { ...microsoftTeamsRecordingListKind, executor: microsoftTeamsRecordingListExecutor },
  { ...microsoftTeamsSubscriptionCreateKind, executor: microsoftTeamsSubscriptionCreateExecutor },
  { ...microsoftTeamsSubscriptionDeleteKind, executor: microsoftTeamsSubscriptionDeleteExecutor },
  { ...microsoftTeamsSubscriptionRenewKind, executor: microsoftTeamsSubscriptionRenewExecutor },
  { ...microsoftTeamsTranscriptAllListKind, executor: microsoftTeamsTranscriptAllListExecutor },
  { ...microsoftTeamsTranscriptGetKind, executor: microsoftTeamsTranscriptGetExecutor },
  { ...microsoftTeamsTranscriptListKind, executor: microsoftTeamsTranscriptListExecutor },
  { ...microsoftTeamsRecordingCreatedTriggerKind, executor: microsoftTeamsRecordingCreatedTriggerExecutor },
  { ...microsoftTeamsTranscriptCreatedTriggerKind, executor: microsoftTeamsTranscriptCreatedTriggerExecutor },
];
