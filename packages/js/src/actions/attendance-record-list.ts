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
 * List who attended one run of a Teams meeting, and for how long.
 *
 * GET
 * /v1.0/users/{userId}/onlineMeetings/{meetingId}/attendanceReports/{reportId}/attendanceRecords
 * —
 * https://learn.microsoft.com/en-us/graph/api/attendancerecord-list?view=graph-rest-1.0
 *
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Microsoft Teams or calls the
 * faker.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { MICROSOFT_TEAMS } from "../service.js";

export const ATTENDANCE_RECORD_LIST_OPERATION = "attendance_record_list";

export type AttendanceRecordListOptions = {
  /** The node's resolved config. Keys: userId, meetingId, reportId. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsAttendanceRecordList(options: AttendanceRecordListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`attendance_record_list: "userId" is required (User ID).`);
  }

  if (config.meetingId === undefined || config.meetingId === null || config.meetingId === "") {
    throw new Error(`attendance_record_list: "meetingId" is required (Meeting ID).`);
  }

  if (config.reportId === undefined || config.reportId === null || config.reportId === "") {
    throw new Error(`attendance_record_list: "reportId" is required (Report ID).`);
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: ATTENDANCE_RECORD_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings/${encodeURIComponent(String(config.meetingId))}/attendanceReports/${encodeURIComponent(String(config.reportId))}/attendanceRecords`,
      query: {},
    },
  });
}
