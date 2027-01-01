/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ai-insight-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ai-insight-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List meeting insights — List the Copilot meeting summaries of a Teams
 * meeting (needs Microsoft 365 Copilot).
 *
 * https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/onlinemeeting-list-aiinsights
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_AI_INSIGHT_LIST_KIND = "@particle-academy/microsoft_teams_ai_insight_list";
export const MICROSOFT_TEAMS_AI_INSIGHT_LIST_OPERATION = "ai_insight_list";

export const MICROSOFT_TEAMS_AI_INSIGHT_LIST_META = microsoftTeamsMeta("action", "a meeting's Copilot insights", "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/onlinemeeting-list-aiinsights");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_AI_INSIGHT_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "One insight per run of the meeting."
  },
  {
    "path": "data.value[].id",
    "type": "string",
    "description": "The insight id, for ai_insight_get."
  },
  {
    "path": "data.value[].callId",
    "type": "string",
    "description": "Which run it summarises."
  },
  {
    "path": "data.value[].contentCorrelationId",
    "type": "string",
    "description": "Pairs it with that run's transcript and recording."
  },
  {
    "path": "data.value[].createdDateTime",
    "type": "string",
    "description": "ISO 8601."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsAiInsightListKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_AI_INSIGHT_LIST_META, {
  name: MICROSOFT_TEAMS_AI_INSIGHT_LIST_KIND,
  aliases: ["microsoft_teams_ai_insight_list"],
  label: "List meeting insights",
  description: "List the Copilot meeting summaries of a Teams meeting (needs Microsoft 365 Copilot).",
  icon: "✨",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_AI_INSIGHT_LIST_OUTPUT,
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
    summarize(MICROSOFT_TEAMS_AI_INSIGHT_LIST_META, config as Record<string, unknown>, "a meeting's Copilot insights"),
});
