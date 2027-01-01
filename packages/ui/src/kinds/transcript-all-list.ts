/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/transcript-all-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/transcript-all-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List all transcripts — List every transcript of the meetings one user
 * organised, in a time window.
 *
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getalltranscripts?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_KIND = "@particle-academy/microsoft_teams_transcript_all_list";
export const MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_OPERATION = "transcript_all_list";

export const MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_META = microsoftTeamsMeta("action", "a user's transcripts", "https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getalltranscripts?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "The transcripts in the window."
  },
  {
    "path": "data.value[].id",
    "type": "string",
    "description": "The transcript id."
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
    "path": "data.value[].transcriptContentUrl",
    "type": "string",
    "description": "A Graph URL answering the WebVTT text with the same access token. This connector does not download it."
  },
  {
    "path": "data.value[].meetingOrganizer.user.id",
    "type": "string",
    "description": "The organizer's user id."
  },
  {
    "path": "data.@odata.nextLink",
    "type": "string",
    "description": "Present when there is another page; its $skiptoken is the next Page token."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsTranscriptAllListKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_META, {
  name: MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_KIND,
  aliases: ["microsoft_teams_transcript_all_list"],
  label: "List all transcripts",
  description: "List every transcript of the meetings one user organised, in a time window.",
  icon: "📝",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "userId",
      "label": "User ID",
      "required": true,
      "description": "The organizer's Microsoft Entra object id. It is both the path's user and the function's meetingOrganizerUserId."
    },
    {
      "type": "text",
      "key": "startDateTime",
      "label": "From",
      "required": true,
      "description": "Only transcripts created at or after this instant, ISO 8601 UTC (e.g. 2026-09-01T00:00:00Z)."
    },
    {
      "type": "text",
      "key": "endDateTime",
      "label": "To",
      "required": true,
      "description": "Only transcripts created before this instant, ISO 8601 UTC."
    },
    {
      "type": "number",
      "key": "top",
      "label": "Page size",
      "min": 1,
      "max": 100,
      "description": "How many transcripts per page. Graph pages with @odata.nextLink; pass its skiptoken back as Page token."
    },
    {
      "type": "text",
      "key": "skipToken",
      "label": "Page token",
      "description": "The $skiptoken from the previous page's @odata.nextLink. Empty for the first page."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_TRANSCRIPT_ALL_LIST_META, config as Record<string, unknown>, "a user's transcripts"),
});
