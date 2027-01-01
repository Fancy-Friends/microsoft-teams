/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ai-insight-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ai-insight-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Get meeting insight — Read the Copilot notes and action items of a Teams
 * meeting (needs Microsoft 365 Copilot).
 *
 * https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/callaiinsight-get
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_AI_INSIGHT_GET_KIND = "@particle-academy/microsoft_teams_ai_insight_get";
export const MICROSOFT_TEAMS_AI_INSIGHT_GET_OPERATION = "ai_insight_get";

export const MICROSOFT_TEAMS_AI_INSIGHT_GET_META = microsoftTeamsMeta("action", "a meeting's Copilot notes", "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/callaiinsight-get");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_AI_INSIGHT_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.meetingNotes",
    "type": "array",
    "description": "Notes: title, text and subpoints."
  },
  {
    "path": "data.actionItems",
    "type": "array",
    "description": "Action items: title, text and ownerDisplayName."
  },
  {
    "path": "data.viewpoint.mentionEvents",
    "type": "array",
    "description": "Where the user was mentioned."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsAiInsightGetKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_AI_INSIGHT_GET_META, {
  name: MICROSOFT_TEAMS_AI_INSIGHT_GET_KIND,
  aliases: ["microsoft_teams_ai_insight_get"],
  label: "Get meeting insight",
  description: "Read the Copilot notes and action items of a Teams meeting (needs Microsoft 365 Copilot).",
  icon: "✨",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_AI_INSIGHT_GET_OUTPUT,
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
      "type": "text",
      "key": "aiInsightId",
      "label": "Insight ID",
      "required": true,
      "description": "From ai_insight_list's data.value[].id."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_AI_INSIGHT_GET_META, config as Record<string, unknown>, "a meeting's Copilot notes"),
});
