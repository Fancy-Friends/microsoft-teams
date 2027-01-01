/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-create-or-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-create-or-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Create or get meeting — Create a Teams meeting for your own external id, or
 * get the one already made for it.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-createorget?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_KIND = "@particle-academy/microsoft_teams_meeting_create_or_get";
export const MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_OPERATION = "meeting_create_or_get";

export const MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_META = microsoftTeamsMeta("action", "create or get a Teams meeting", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-createorget?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_OUTPUT: OutputField[] = [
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
    "path": "data.externalId",
    "type": "string",
    "description": "The external id, echoed."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsMeetingCreateOrGetKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_META, {
  name: MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_KIND,
  aliases: ["microsoft_teams_meeting_create_or_get"],
  label: "Create or get meeting",
  description: "Create a Teams meeting for your own external id, or get the one already made for it.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_OUTPUT,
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
      "key": "externalId",
      "label": "External ID",
      "required": true,
      "description": "Your own id for this meeting -- a booking or ticket id. The same one always answers the same meeting for this user."
    },
    {
      "type": "text",
      "key": "subject",
      "label": "Subject",
      "description": "The meeting's title."
    },
    {
      "type": "text",
      "key": "startDateTime",
      "label": "Starts at",
      "description": "ISO 8601 with an offset. Empty starts it now."
    },
    {
      "type": "text",
      "key": "endDateTime",
      "label": "Ends at",
      "description": "ISO 8601 with an offset. Empty ends it an hour after the start. An end without a start is refused."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_MEETING_CREATE_OR_GET_META, config as Record<string, unknown>, "create or get a Teams meeting"),
});
