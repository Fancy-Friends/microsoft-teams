/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-update.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-update.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Update meeting — Change a Teams meeting's subject, time or settings.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-update?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_MEETING_UPDATE_KIND = "@particle-academy/microsoft_teams_meeting_update";
export const MICROSOFT_TEAMS_MEETING_UPDATE_OPERATION = "meeting_update";

export const MICROSOFT_TEAMS_MEETING_UPDATE_META = microsoftTeamsMeta("action", "update a Teams meeting", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-update?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_MEETING_UPDATE_OUTPUT: OutputField[] = [
  {
    "path": "data.id",
    "type": "string",
    "description": "The meeting's id."
  },
  {
    "path": "data.joinWebUrl",
    "type": "string",
    "description": "The join link."
  },
  {
    "path": "data.subject",
    "type": "string",
    "description": "The meeting's subject."
  },
  {
    "path": "data.startDateTime",
    "type": "string",
    "description": "ISO 8601."
  },
  {
    "path": "data.endDateTime",
    "type": "string",
    "description": "ISO 8601."
  },
  {
    "path": "data.allowTranscription",
    "type": "boolean",
    "description": "Whether the meeting may be transcribed."
  },
  {
    "path": "data.recordAutomatically",
    "type": "boolean",
    "description": "Whether recording starts by itself."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsMeetingUpdateKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_MEETING_UPDATE_META, {
  name: MICROSOFT_TEAMS_MEETING_UPDATE_KIND,
  aliases: ["microsoft_teams_meeting_update"],
  label: "Update meeting",
  description: "Change a Teams meeting's subject, time or settings.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: MICROSOFT_TEAMS_MEETING_UPDATE_OUTPUT,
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
    },
    {
      "type": "json",
      "key": "changes",
      "label": "Changes",
      "required": true,
      "description": "The properties to change, as one JSON object -- e.g. {\"subject\": \"Q1 review\", \"recordAutomatically\": true}. Send startDateTime AND endDateTime together, and a whole participants.attendees list or none."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_MEETING_UPDATE_META, config as Record<string, unknown>, "update a Teams meeting"),
});
