/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-all-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-all-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * List every recording of the meetings one user organised, in a time window.
 *
 * GET
 * /v1.0/users/{userId}/onlineMeetings/getAllRecordings(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})
 * —
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getallrecordings?view=graph-rest-1.0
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

export const RECORDING_ALL_LIST_OPERATION = "recording_all_list";

export type RecordingAllListOptions = {
  /** The node's resolved config. Keys: userId, startDateTime, endDateTime, top, skipToken. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsRecordingAllList(options: RecordingAllListOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`recording_all_list: "userId" is required (User ID).`);
  }

  if (config.startDateTime === undefined || config.startDateTime === null || config.startDateTime === "") {
    throw new Error(`recording_all_list: "startDateTime" is required (From).`);
  }

  if (config.endDateTime === undefined || config.endDateTime === null || config.endDateTime === "") {
    throw new Error(`recording_all_list: "endDateTime" is required (To).`);
  }

  {
    const n = Number(config.top);
    const given = config.top !== undefined && config.top !== null && config.top !== "";
    if (given && !(Number.isInteger(n))) {
      throw new Error(
        `recording_all_list: "top" must be a integer, got ${JSON.stringify(config.top)}.`,
      );
    }
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: RECORDING_ALL_LIST_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings/getAllRecordings(meetingOrganizerUserId='${encodeURIComponent(String(config.userId))}',startDateTime=${encodeURIComponent(String(config.startDateTime))},endDateTime=${encodeURIComponent(String(config.endDateTime))})`,
      query: {
        ...(config.top !== undefined && config.top !== null && config.top !== "" ? { "$top": Math.trunc(Number(config.top)) } : {}),
        ...(config.skipToken !== undefined && config.skipToken !== null && config.skipToken !== "" ? { "$skiptoken": String(config.skipToken) } : {}),
      },
    },
  });
}
