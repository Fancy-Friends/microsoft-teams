/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-update.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-update.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Change a Teams meeting's subject, time or settings.
 *
 * PATCH /v1.0/users/{userId}/onlineMeetings/{meetingId} —
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-update?view=graph-rest-1.0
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

export const MEETING_UPDATE_OPERATION = "meeting_update";

export type MeetingUpdateOptions = {
  /** The node's resolved config. Keys: userId, meetingId, changes. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsMeetingUpdate(options: MeetingUpdateOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`meeting_update: "userId" is required (User ID).`);
  }

  if (config.meetingId === undefined || config.meetingId === null || config.meetingId === "") {
    throw new Error(`meeting_update: "meetingId" is required (Meeting ID).`);
  }

  if (config.changes === undefined || config.changes === null || config.changes === "") {
    throw new Error(`meeting_update: "changes" is required (Changes).`);
  }
  if (typeof config.changes === "string" && config.changes !== "") {
    try {
      JSON.parse(config.changes);
    } catch (error) {
      throw new Error(`meeting_update: "changes" must be JSON: ${(error as Error).message}`);
    }
  }
  if (config.changes !== undefined && config.changes !== null && config.changes !== "") {
    const parsed: unknown = typeof config.changes === "string" ? JSON.parse(config.changes) : config.changes;
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("meeting_update: \"changes\" must be a JSON object — its keys become the request body.");
    }
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: MEETING_UPDATE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "PATCH",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings/${encodeURIComponent(String(config.meetingId))}`,
      json: {
        ...(config.changes !== undefined && config.changes !== null && config.changes !== "" ? ((typeof config.changes === "string" ? JSON.parse(config.changes) : config.changes) as Record<string, unknown>) : {}),
      },
    },
  });
}
