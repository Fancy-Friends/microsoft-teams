/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List recordings — List a finished Teams meeting's recordings and their
 * download URLs.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-recordings?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_RECORDING_LIST_KIND = "@particle-academy/microsoft_teams_recording_list";
export const MICROSOFT_TEAMS_RECORDING_LIST_OPERATION = "recording_list";

export const MICROSOFT_TEAMS_RECORDING_LIST_META = microsoftTeamsMeta("action", "a meeting's recordings", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-recordings?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_RECORDING_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "Usually one per run of the meeting."
  },
  {
    "path": "data.value[].id",
    "type": "string",
    "description": "The recording id."
  },
  {
    "path": "data.value[].meetingId",
    "type": "string",
    "description": "The meeting it belongs to."
  },
  {
    "path": "data.value[].callId",
    "type": "string",
    "description": "Which run of the meeting it came from."
  },
  {
    "path": "data.value[].createdDateTime",
    "type": "string",
    "description": "When it was created, ISO 8601."
  },
  {
    "path": "data.value[].contentCorrelationId",
    "type": "string",
    "description": "The same value on a transcript and the recording of the same run -- how the two are paired."
  },
  {
    "path": "data.value[].recordingContentUrl",
    "type": "string",
    "description": "A Graph URL answering the video (video/mp4) with the same access token. This connector does not download it."
  },
  {
    "path": "data.value[].meetingOrganizer.user.id",
    "type": "string",
    "description": "The organizer's user id."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsRecordingListKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_RECORDING_LIST_META, {
  name: MICROSOFT_TEAMS_RECORDING_LIST_KIND,
  aliases: ["microsoft_teams_recording_list"],
  label: "List recordings",
  description: "List a finished Teams meeting's recordings and their download URLs.",
  icon: "📼",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_RECORDING_LIST_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "userId",
      "label": "User ID",
      "required": true,
      "description": "The meeting organizer's Microsoft Entra object id."
    },
    {
      "type": "text",
      "key": "meetingId",
      "label": "Meeting ID",
      "required": true,
      "description": "The onlineMeeting id -- meeting_get's or meeting_find's data.id."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_RECORDING_LIST_META, config as Record<string, unknown>, "a meeting's recordings"),
});
