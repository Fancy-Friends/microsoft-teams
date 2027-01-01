/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/triggers/recording-created.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/triggers/recording-created.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Teams recording ready — Start a run when a Teams meeting's recording is
 * ready.
 *
 * https://learn.microsoft.com/en-us/graph/teams-changenotifications-callrecording-and-calltranscript
 *
 * Delivery: subscription. The host calls subscription_create with resource
 * communications/onlineMeetings/getAllRecordings (or the per-user form), its
 * own URL for this trigger as both notification and lifecycle URL, an expiry
 * of now plus this lifetime, and the connection's clientState. It answers
 * Graph's validationToken challenge as plain text within 10 seconds, or the
 * subscription is refused. It stores the id and expirationDateTime, and 3600
 * seconds before expiry calls subscription_renew; a 404 means it is gone, so
 * it creates again and catches up with recording_all_list from the last
 * recording it handled. Subscribe BEFORE meetings run: Graph only notifies for
 * a transcript whose transcription started after the subscription existed.
 * Every delivery is a batch: compare each item's clientState with the
 * connection's, answer 202, then call recording_get with the user, meeting and
 * recording ids from the item's resource.
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_KIND = "@particle-academy/microsoft_teams_recording_created_trigger";
export const MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_OPERATION = "recording_created";

export const MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_META = microsoftTeamsMeta("trigger", "a new recording", "https://learn.microsoft.com/en-us/graph/teams-changenotifications-callrecording-and-calltranscript");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_OUTPUT: OutputField[] = [
  {
    "path": "value",
    "type": "array",
    "description": "The notifications in this delivery -- a batch."
  },
  {
    "path": "value[].subscriptionId",
    "type": "string",
    "description": "Which subscription this item belongs to."
  },
  {
    "path": "value[].changeType",
    "type": "string",
    "description": "created."
  },
  {
    "path": "value[].resource",
    "type": "string",
    "description": "The recording's path: users('{userId}')/onlineMeetings('{meetingId}')/recordings('{id}')."
  },
  {
    "path": "value[].resourceData.id",
    "type": "string",
    "description": "The recording id. recording_get reads the rest."
  },
  {
    "path": "value[].tenantId",
    "type": "string",
    "description": "The tenant it happened in."
  },
  {
    "path": "value[].lifecycleEvent",
    "type": "string",
    "description": "Only on a LIFECYCLE notification: subscriptionRemoved, missed or reauthorizationRequired."
  }
];

export const microsoftTeamsRecordingCreatedTriggerKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_META, {
  name: MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_KIND,
  aliases: ["microsoft_teams_recording_created_trigger"],
  label: "Teams recording ready",
  description: "Start a run when a Teams meeting's recording is ready.",
  icon: "📼",
  inputs: [],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_OUTPUT,
  configSchema: [],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_RECORDING_CREATED_TRIGGER_META, config as Record<string, unknown>, "a new recording"),
});
