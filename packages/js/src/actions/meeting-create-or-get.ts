/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-create-or-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-create-or-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Create a Teams meeting for your own external id, or get the one already made
 * for it.
 *
 * POST /v1.0/users/{userId}/onlineMeetings/createOrGet —
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-createorget?view=graph-rest-1.0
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

export const MEETING_CREATE_OR_GET_OPERATION = "meeting_create_or_get";

export type MeetingCreateOrGetOptions = {
  /** The node's resolved config. Keys: userId, externalId, subject, startDateTime, endDateTime. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsMeetingCreateOrGet(options: MeetingCreateOrGetOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`meeting_create_or_get: "userId" is required (User ID).`);
  }

  if (config.externalId === undefined || config.externalId === null || config.externalId === "") {
    throw new Error(`meeting_create_or_get: "externalId" is required (External ID).`);
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: MEETING_CREATE_OR_GET_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "POST",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings/createOrGet`,
      json: {
        "externalId": String(config.externalId),
        ...(config.subject !== undefined && config.subject !== null && config.subject !== "" ? { "subject": String(config.subject) } : {}),
        ...(config.startDateTime !== undefined && config.startDateTime !== null && config.startDateTime !== "" ? { "startDateTime": String(config.startDateTime) } : {}),
        ...(config.endDateTime !== undefined && config.endDateTime !== null && config.endDateTime !== "" ? { "endDateTime": String(config.endDateTime) } : {}),
      },
    },
  });
}
