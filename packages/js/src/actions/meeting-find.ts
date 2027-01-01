/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/meeting-find.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/meeting-find.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Find a Teams meeting by its join link or its join meeting ID.
 *
 * GET /v1.0/users/{userId}/onlineMeetings —
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-get?view=graph-rest-1.0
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

export const MEETING_FIND_OPERATION = "meeting_find";

export type MeetingFindOptions = {
  /** The node's resolved config. Keys: userId, filter. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function microsoftTeamsMeetingFind(options: MeetingFindOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.userId === undefined || config.userId === null || config.userId === "") {
    throw new Error(`meeting_find: "userId" is required (User ID).`);
  }

  if (config.filter === undefined || config.filter === null || config.filter === "") {
    throw new Error(`meeting_find: "filter" is required (Filter).`);
  }

  return callConnector(MICROSOFT_TEAMS, {
    operation: MEETING_FIND_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/v1.0/users/${encodeURIComponent(String(config.userId))}/onlineMeetings`,
      query: {
        "$filter": String(config.filter),
      },
    },
  });
}
