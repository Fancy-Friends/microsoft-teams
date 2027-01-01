/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-delete.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-delete.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Delete meeting — Delete a Teams meeting.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-delete?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_MEETING_DELETE_KIND = "@particle-academy/microsoft_teams_meeting_delete";
export const MICROSOFT_TEAMS_MEETING_DELETE_OPERATION = "meeting_delete";

export const MICROSOFT_TEAMS_MEETING_DELETE_META = microsoftTeamsMeta("action", "delete a Teams meeting", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-delete?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_MEETING_DELETE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Graph answers 204 with no body, so this is the only thing published."
  }
];

export const microsoftTeamsMeetingDeleteKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_MEETING_DELETE_META, {
  name: MICROSOFT_TEAMS_MEETING_DELETE_KIND,
  aliases: ["microsoft_teams_meeting_delete"],
  label: "Delete meeting",
  description: "Delete a Teams meeting.",
  icon: "🗑️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: MICROSOFT_TEAMS_MEETING_DELETE_OUTPUT,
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
    summarize(MICROSOFT_TEAMS_MEETING_DELETE_META, config as Record<string, unknown>, "delete a Teams meeting"),
});
