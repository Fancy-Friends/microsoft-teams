/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-find.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-find.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Find meeting — Find a Teams meeting by its join link or its join meeting ID.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-get?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_MEETING_FIND_KIND = "@particle-academy/microsoft_teams_meeting_find";
export const MICROSOFT_TEAMS_MEETING_FIND_OPERATION = "meeting_find";

export const MICROSOFT_TEAMS_MEETING_FIND_META = microsoftTeamsMeta("action", "find a Teams meeting", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-get?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_MEETING_FIND_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "The matching meetings -- one when the filter matched, none when it did not."
  },
  {
    "path": "data.value[].id",
    "type": "string",
    "description": "The meeting's id, for meeting_get, transcript_list and the rest."
  },
  {
    "path": "data.value[].joinWebUrl",
    "type": "string",
    "description": "The join link."
  },
  {
    "path": "data.value[].subject",
    "type": "string",
    "description": "The meeting's subject."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsMeetingFindKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_MEETING_FIND_META, {
  name: MICROSOFT_TEAMS_MEETING_FIND_KIND,
  aliases: ["microsoft_teams_meeting_find"],
  label: "Find meeting",
  description: "Find a Teams meeting by its join link or its join meeting ID.",
  icon: "🔎",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_MEETING_FIND_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "userId",
      "label": "User ID",
      "required": true,
      "description": "The Entra object id of the organizer, or of an attendee."
    },
    {
      "type": "text",
      "key": "filter",
      "label": "Filter",
      "required": true,
      "placeholder": "JoinWebUrl eq 'https://teams.microsoft.com/l/meetup-join/...'",
      "description": "One of Graph's two supported filters: JoinWebUrl eq '<join link>' or joinMeetingIdSettings/joinMeetingId eq '<meeting ID>'. A quote inside the value is written twice ('')."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_MEETING_FIND_META, config as Record<string, unknown>, "find a Teams meeting"),
});
