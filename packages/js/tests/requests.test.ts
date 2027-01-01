/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * What Microsoft Teams actually receives.
 *
 * Every assertion below is about the request rather than the response, and
 * none of it touches the network: the transport is a stub that records what it
 * was handed.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import type { PreparedRequest } from "@particle-academy/fancy-connector-core";

import { microsoftTeamsAiInsightGet } from "../src/actions/ai-insight-get.js";
import { microsoftTeamsAiInsightList } from "../src/actions/ai-insight-list.js";
import { microsoftTeamsAttendanceRecordList } from "../src/actions/attendance-record-list.js";
import { microsoftTeamsAttendanceReportList } from "../src/actions/attendance-report-list.js";
import { microsoftTeamsMeetingCreateOrGet } from "../src/actions/meeting-create-or-get.js";
import { microsoftTeamsMeetingCreate } from "../src/actions/meeting-create.js";
import { microsoftTeamsMeetingDelete } from "../src/actions/meeting-delete.js";
import { microsoftTeamsMeetingFind } from "../src/actions/meeting-find.js";
import { microsoftTeamsMeetingGet } from "../src/actions/meeting-get.js";
import { microsoftTeamsMeetingUpdate } from "../src/actions/meeting-update.js";
import { microsoftTeamsRecordingAllList } from "../src/actions/recording-all-list.js";
import { microsoftTeamsRecordingGet } from "../src/actions/recording-get.js";
import { microsoftTeamsRecordingList } from "../src/actions/recording-list.js";
import { microsoftTeamsSubscriptionCreate } from "../src/actions/subscription-create.js";
import { microsoftTeamsSubscriptionDelete } from "../src/actions/subscription-delete.js";
import { microsoftTeamsSubscriptionRenew } from "../src/actions/subscription-renew.js";
import { microsoftTeamsTranscriptAllList } from "../src/actions/transcript-all-list.js";
import { microsoftTeamsTranscriptGet } from "../src/actions/transcript-get.js";
import { microsoftTeamsTranscriptList } from "../src/actions/transcript-list.js";

/** Capture the prepared request instead of sending it. */
function capture() {
  const seen: PreparedRequest[] = [];

  return {
    seen,
    transport: async (request: PreparedRequest) => {
      seen.push(request);

      return { status: 200, body: JSON.stringify({ id: "captured" }), headers: {} };
    },
  };
}

const CREDENTIALS = {
  "clientId": "test_clientId",
  "clientSecret": "test_clientSecret",
  "accessToken": "test_accessToken",
  "refreshToken": "test_refreshToken",
  "clientState": "test_clientState"
};

test("ai_insight_get sends GET /v1.0/copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights/{aiInsightId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsAiInsightGet({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "aiInsightId": "example-aiInsightId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/copilot/users/example-userId/onlineMeetings/example-meetingId/aiInsights/example-aiInsightId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("ai_insight_list sends GET /v1.0/copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsAiInsightList({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/copilot/users/example-userId/onlineMeetings/example-meetingId/aiInsights"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("attendance_record_list sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/attendanceReports/{reportId}/attendanceRecords", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsAttendanceRecordList({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "reportId": "example-reportId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/attendanceReports/example-reportId/attendanceRecords"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("attendance_report_list sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/attendanceReports", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsAttendanceReportList({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/attendanceReports"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("meeting_create_or_get sends POST /v1.0/users/{userId}/onlineMeetings/createOrGet", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingCreateOrGet({
    config: {
      "userId": "example-userId",
      "externalId": "example-externalId",
      "subject": "example-subject",
      "startDateTime": "example-startDateTime",
      "endDateTime": "example-endDateTime"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/createOrGet"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "externalId": "example-externalId",
    "subject": "example-subject",
    "startDateTime": "example-startDateTime",
    "endDateTime": "example-endDateTime"
  });
});

test("meeting_create sends POST /v1.0/users/{userId}/onlineMeetings", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingCreate({
    config: {
      "userId": "example-userId",
      "subject": "example-subject",
      "startDateTime": "example-startDateTime",
      "endDateTime": "example-endDateTime",
      "passcodeRequired": true
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "subject": "example-subject",
    "startDateTime": "example-startDateTime",
    "endDateTime": "example-endDateTime",
    "joinMeetingIdSettings": {
      "isPasscodeRequired": true
    }
  });
});

test("meeting_delete sends DELETE /v1.0/users/{userId}/onlineMeetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingDelete({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "DELETE");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("meeting_find sends GET /v1.0/users/{userId}/onlineMeetings", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingFind({
    config: {
      "userId": "example-userId",
      "filter": "example-filter"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "$filter": "example-filter"
    },
  );
});

test("meeting_get sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingGet({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("meeting_update sends PATCH /v1.0/users/{userId}/onlineMeetings/{meetingId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsMeetingUpdate({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "changes": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("recording_all_list sends GET /v1.0/users/{userId}/onlineMeetings/getAllRecordings(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsRecordingAllList({
    config: {
      "userId": "example-userId",
      "startDateTime": "example-startDateTime",
      "endDateTime": "example-endDateTime",
      "top": 1000,
      "skipToken": "example-skipToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/getAllRecordings(meetingOrganizerUserId='example-userId',startDateTime=example-startDateTime,endDateTime=example-endDateTime)"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "$top": "1000",
      "$skiptoken": "example-skipToken"
    },
  );
});

test("recording_get sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/recordings/{recordingId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsRecordingGet({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "recordingId": "example-recordingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/recordings/example-recordingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("recording_list sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/recordings", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsRecordingList({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/recordings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("subscription_create sends POST /v1.0/subscriptions", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsSubscriptionCreate({
    config: {
      "resource": "communications/onlineMeetings/getAllTranscripts",
      "notificationUrl": "example-notificationUrl",
      "lifecycleNotificationUrl": "example-lifecycleNotificationUrl",
      "expirationDateTime": "example-expirationDateTime",
      "clientState": "example-clientState"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/subscriptions"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "resource": "communications/onlineMeetings/getAllTranscripts",
    "notificationUrl": "example-notificationUrl",
    "lifecycleNotificationUrl": "example-lifecycleNotificationUrl",
    "expirationDateTime": "example-expirationDateTime",
    "clientState": "example-clientState",
    "changeType": "created"
  });
});

test("subscription_delete sends DELETE /v1.0/subscriptions/{id}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsSubscriptionDelete({
    config: {
      "id": "example-id"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "DELETE");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/subscriptions/example-id"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("subscription_renew sends PATCH /v1.0/subscriptions/{id}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsSubscriptionRenew({
    config: {
      "id": "example-id",
      "expirationDateTime": "example-expirationDateTime"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/subscriptions/example-id"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "expirationDateTime": "example-expirationDateTime"
  });
});

test("transcript_all_list sends GET /v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsTranscriptAllList({
    config: {
      "userId": "example-userId",
      "startDateTime": "example-startDateTime",
      "endDateTime": "example-endDateTime",
      "top": 1000,
      "skipToken": "example-skipToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='example-userId',startDateTime=example-startDateTime,endDateTime=example-endDateTime)"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "$top": "1000",
      "$skiptoken": "example-skipToken"
    },
  );
});

test("transcript_get sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/transcripts/{transcriptId}", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsTranscriptGet({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "transcriptId": "example-transcriptId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/transcripts/example-transcriptId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("transcript_list sends GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/transcripts", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsTranscriptList({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/v1.0/users/example-userId/onlineMeetings/example-meetingId/transcripts"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("the credential is placed the way the provider wants it", async () => {
  const { seen, transport } = capture();

  await microsoftTeamsAiInsightGet({
    config: {
      "userId": "example-userId",
      "meetingId": "example-meetingId",
      "aiInsightId": "example-aiInsightId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen[0]!.headers.Authorization, "Bearer test_accessToken");
});

test("a missing required field is refused BEFORE anything is sent", async () => {
  // Nothing was attempted, so there is nothing to classify — and the message names
  // the field, rather than letting the provider answer three frames later with
  // "invalid request".
  const { seen, transport } = capture();

  await assert.rejects(
    microsoftTeamsAiInsightGet({
      config: {
        "meetingId": "example-meetingId",
        "aiInsightId": "example-aiInsightId"
      },
      credentials: CREDENTIALS,
      mode: "live",
      transport,
    }),
    new RegExp("userId"),
  );

  assert.equal(seen.length, 0, "the request must not have been sent");
});
