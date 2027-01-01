/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/attendance-report-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/attendance-report-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List attendance reports — List the attendance reports of a Teams meeting --
 * one per time it ran.
 *
 * https://learn.microsoft.com/en-us/graph/api/meetingattendancereport-list?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_KIND = "@particle-academy/microsoft_teams_attendance_report_list";
export const MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_OPERATION = "attendance_report_list";

export const MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_META = microsoftTeamsMeta("action", "a meeting's attendance reports", "https://learn.microsoft.com/en-us/graph/api/meetingattendancereport-list?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "Up to the 50 most recent reports."
  },
  {
    "path": "data.value[].id",
    "type": "string",
    "description": "The report id, for attendance_record_list."
  },
  {
    "path": "data.value[].totalParticipantCount",
    "type": "number",
    "description": "How many people attended."
  },
  {
    "path": "data.value[].meetingStartDateTime",
    "type": "string",
    "description": "When that run of the meeting started, ISO 8601."
  },
  {
    "path": "data.value[].meetingEndDateTime",
    "type": "string",
    "description": "When it ended."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsAttendanceReportListKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_META, {
  name: MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_KIND,
  aliases: ["microsoft_teams_attendance_report_list"],
  label: "List attendance reports",
  description: "List the attendance reports of a Teams meeting -- one per time it ran.",
  icon: "🧾",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_OUTPUT,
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
    summarize(MICROSOFT_TEAMS_ATTENDANCE_REPORT_LIST_META, config as Record<string, unknown>, "a meeting's attendance reports"),
});
