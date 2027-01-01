/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/attendance-record-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/attendance-record-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List attendance — List who attended one run of a Teams meeting, and for how
 * long.
 *
 * https://learn.microsoft.com/en-us/graph/api/attendancerecord-list?view=graph-rest-1.0
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_KIND = "@particle-academy/microsoft_teams_attendance_record_list";
export const MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_OPERATION = "attendance_record_list";

export const MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_META = microsoftTeamsMeta("action", "a meeting's attendees", "https://learn.microsoft.com/en-us/graph/api/attendancerecord-list?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.value",
    "type": "array",
    "description": "One record per attendee."
  },
  {
    "path": "data.value[].emailAddress",
    "type": "string",
    "description": "The attendee's email, when Teams knows it."
  },
  {
    "path": "data.value[].role",
    "type": "string",
    "description": "Organizer, Presenter or Attendee."
  },
  {
    "path": "data.value[].totalAttendanceInSeconds",
    "type": "number",
    "description": "Time in the meeting, summed over every interval."
  },
  {
    "path": "data.value[].identity.displayName",
    "type": "string",
    "description": "The attendee's display name."
  },
  {
    "path": "data.value[].attendanceIntervals",
    "type": "array",
    "description": "Each join and leave: joinDateTime, leaveDateTime, durationInSeconds."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsAttendanceRecordListKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_META, {
  name: MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_KIND,
  aliases: ["microsoft_teams_attendance_record_list"],
  label: "List attendance",
  description: "List who attended one run of a Teams meeting, and for how long.",
  icon: "🧾",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_OUTPUT,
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
      "key": "reportId",
      "label": "Report ID",
      "required": true,
      "description": "From attendance_report_list's data.value[].id."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_ATTENDANCE_RECORD_LIST_META, config as Record<string, unknown>, "a meeting's attendees"),
});
