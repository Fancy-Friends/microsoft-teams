/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Read one recording of a Teams meeting.
 *
 * GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/recordings/{recordingId}
 * —
 * https://learn.microsoft.com/en-us/graph/api/callrecording-get?view=graph-rest-1.0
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

export const RECORDING_GET_OPERATION = "recording_get";

export type RecordingGetOptions = {
  /** The node's resolved config. Keys: userId, meetingId, recordingId. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsRecordingGet(options: RecordingGetOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`recording_get: "userId" is required (User ID).`);
  }

  if (config.meetingId === undefined || config.meetingId === null || config.meetingId === "") {
    throw new Error(`recording_get: "meetingId" is required (Meeting ID).`);
  }

  if (config.recordingId === undefined || config.recordingId === null || config.recordingId === "") {
    throw new Error(`recording_get: "recordingId" is required (Recording ID).`);
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: RECORDING_GET_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings/${encodeURIComponent(String(config.meetingId))}/recordings/${encodeURIComponent(String(config.recordingId))}`,
      query: {},
    },
  });
}
