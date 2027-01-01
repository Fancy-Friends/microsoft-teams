/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/fixtures/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/fixtures/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * The Microsoft Teams faker.
 *
 * Shapes, not behaviour: the goal is that a downstream node sees the field
 * NAMES Microsoft Teams actually publishes, so an author can wire {{
 * $json.data.id }} against a fake and have it keep working against the real
 * thing.
 *
 * Deterministic — same inputs, same output. A faker returning a fresh uuid
 * every call cannot be asserted on, so its fixtures degrade to "it did not
 * throw", which is the assertion that catches nothing.
 */

import type { ConnectorFaker, FakeRequest } from "@particle-academy/fancy-connector-core";

function fakeAiInsightGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.aiInsightId !== undefined && config.aiInsightId !== null && config.aiInsightId !== "" ? String(config.aiInsightId) : fake.id("insight")),
    "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "createdDateTime": "2026-09-22T15:02:11.0000000Z",
    "endDateTime": "2026-09-22T14:29:12.0000000Z",
    "meetingNotes": [
      {
        "title": "Launch plan",
        "text": "The team agreed the launch date.",
        "subpoints": [
          {
            "title": "Date",
            "text": "Launch moves to the first week of October.",
          },
        ],
      },
    ],
    "actionItems": [
      {
        "title": "Send the brief",
        "text": "Send the launch brief to marketing.",
        "ownerDisplayName": "Ada Lovelace",
      },
    ],
    "viewpoint": {
      "mentionEvents": [],
    },
  };
}

function fakeAiInsightList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("insight"),
        "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "createdDateTime": "2026-09-22T15:02:11.0000000Z",
        "endDateTime": "2026-09-22T14:29:12.0000000Z",
      },
    ],
  };
}

function fakeAttendanceRecordList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "emailAddress": "ada@example.test",
        "role": "Organizer",
        "totalAttendanceInSeconds": 1701,
        "identity": {
          "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
          "displayName": "Ada Lovelace",
          "tenantId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        },
        "attendanceIntervals": [
          {
            "joinDateTime": "2026-09-22T14:00:51.0000000Z",
            "leaveDateTime": "2026-09-22T14:29:12.0000000Z",
            "durationInSeconds": 1701,
          },
        ],
      },
    ],
  };
}

function fakeAttendanceReportList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "totalParticipantCount": 3,
        "meetingStartDateTime": "2026-09-22T14:00:51.0000000Z",
        "meetingEndDateTime": "2026-09-22T14:29:12.0000000Z",
        "attendanceRecords": [],
      },
    ],
  };
}

function fakeMeetingCreateOrGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": fake.id("MSo"),
    "subject": (config.subject !== undefined && config.subject !== null && config.subject !== "" ? String(config.subject) : "Weekly sync"),
    "startDateTime": "2026-09-22T14:00:00Z",
    "endDateTime": "2026-09-22T14:30:00Z",
    "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
    "allowRecording": true,
    "allowTranscription": true,
    "recordAutomatically": false,
    "participants": {
      "organizer": {
        "identity": {
          "user": {
            "id": (config.userId !== undefined && config.userId !== null && config.userId !== "" ? String(config.userId) : fake.id("u")),
            "displayName": "Ada Lovelace",
          },
        },
      },
    },
    "externalId": (config.externalId !== undefined && config.externalId !== null && config.externalId !== "" ? String(config.externalId) : fake.id("ext")),
  };
}

function fakeMeetingCreate({ config, fake }: FakeRequest): unknown {
  return {
    "id": fake.id("MSo"),
    "creationDateTime": "2026-09-16T09:00:00.0000000Z",
    "subject": (config.subject !== undefined && config.subject !== null && config.subject !== "" ? String(config.subject) : "Weekly sync"),
    "startDateTime": (config.startDateTime !== undefined && config.startDateTime !== null && config.startDateTime !== "" ? String(config.startDateTime) : "2026-09-22T14:00:00Z"),
    "endDateTime": (config.endDateTime !== undefined && config.endDateTime !== null && config.endDateTime !== "" ? String(config.endDateTime) : "2026-09-22T14:30:00Z"),
    "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
    "participants": {
      "organizer": {
        "identity": {
          "user": {
            "id": fake.id("u"),
            "displayName": "Ada Lovelace",
          },
        },
      },
    },
    "joinMeetingIdSettings": {
      "joinMeetingId": Array.from({ length: 9 }, () => fake.int(0, 9)).join(""),
      "isPasscodeRequired": (config.passcodeRequired !== undefined && config.passcodeRequired !== null && config.passcodeRequired !== "" ? Boolean(config.passcodeRequired) : false),
      "passcode": Array.from({ length: 6 }, () => fake.int(0, 9)).join(""),
    },
  };
}

function fakeMeetingDelete({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeMeetingFind({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("MSo"),
        "subject": "Weekly sync",
        "startDateTime": "2026-09-22T14:00:00Z",
        "endDateTime": "2026-09-22T14:30:00Z",
        "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
        "allowRecording": true,
        "allowTranscription": true,
        "recordAutomatically": false,
        "participants": {
          "organizer": {
            "identity": {
              "user": {
                "id": (config.userId !== undefined && config.userId !== null && config.userId !== "" ? String(config.userId) : fake.id("u")),
                "displayName": "Ada Lovelace",
              },
            },
          },
        },
      },
    ],
  };
}

function fakeMeetingGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
    "subject": "Weekly sync",
    "startDateTime": "2026-09-22T14:00:00Z",
    "endDateTime": "2026-09-22T14:30:00Z",
    "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
    "participants": {
      "organizer": {
        "identity": {
          "user": {
            "id": (config.userId !== undefined && config.userId !== null && config.userId !== "" ? String(config.userId) : fake.id("u")),
            "displayName": "Ada Lovelace",
          },
        },
      },
    },
  };
}

function fakeMeetingUpdate({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
    "subject": "Weekly sync",
    "startDateTime": "2026-09-22T14:00:00Z",
    "endDateTime": "2026-09-22T14:30:00Z",
    "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
    "allowRecording": true,
    "allowTranscription": true,
    "recordAutomatically": false,
    "participants": {
      "organizer": {
        "identity": {
          "user": {
            "id": (config.userId !== undefined && config.userId !== null && config.userId !== "" ? String(config.userId) : fake.id("u")),
            "displayName": "Ada Lovelace",
          },
        },
      },
    },
  };
}

function fakeRecordingAllList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("recording"),
        "meetingId": fake.id("MSo"),
        "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "createdDateTime": "2026-09-22T14:30:05.0000000Z",
        "endDateTime": "2026-09-22T14:30:10.0000000Z",
        "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "recordingContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content",
        "meetingOrganizer": {
          "user": {
            "id": fake.id("u"),
            "displayName": "Ada Lovelace",
          },
        },
      },
    ],
  };
}

function fakeRecordingGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.recordingId !== undefined && config.recordingId !== null && config.recordingId !== "" ? String(config.recordingId) : fake.id("recording")),
    "meetingId": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
    "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "createdDateTime": "2026-09-22T14:30:05.0000000Z",
    "endDateTime": "2026-09-22T14:30:10.0000000Z",
    "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "recordingContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content",
    "meetingOrganizer": {
      "user": {
        "id": fake.id("u"),
        "displayName": "Ada Lovelace",
      },
    },
  };
}

function fakeRecordingList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("recording"),
        "meetingId": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
        "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "createdDateTime": "2026-09-22T14:30:05.0000000Z",
        "endDateTime": "2026-09-22T14:30:10.0000000Z",
        "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "recordingContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content",
        "meetingOrganizer": {
          "user": {
            "id": fake.id("u"),
            "displayName": "Ada Lovelace",
          },
        },
      },
    ],
  };
}

function fakeSubscriptionCreate({ config, fake }: FakeRequest): unknown {
  const boundResource = (config.resource !== undefined && config.resource !== null && config.resource !== "" ? String(config.resource) : "communications/onlineMeetings/getAllTranscripts");
  const boundNotificationurl = (config.notificationUrl !== undefined && config.notificationUrl !== null && config.notificationUrl !== "" ? String(config.notificationUrl) : "https://host.example.test/hooks/microsoft-teams");
  const boundClientstate = (config.clientState !== undefined && config.clientState !== null && config.clientState !== "" ? String(config.clientState) : fake.id("cs"));

  return {
    "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity",
    "id": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "resource": boundResource,
    "applicationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "changeType": "created",
    "clientState": boundClientstate,
    "notificationUrl": boundNotificationurl,
    "expirationDateTime": "2026-09-25T14:23:45.9356913Z",
    "creatorId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "latestSupportedTlsVersion": "v1_2",
    "notificationContentType": "application/json",
  };
}

function fakeSubscriptionDelete({ config, fake }: FakeRequest): unknown {
  return {};
}

function fakeSubscriptionRenew({ config, fake }: FakeRequest): unknown {
  const boundId = (config.id !== undefined && config.id !== null && config.id !== "" ? String(config.id) : `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`);
  const boundExpirationdatetime = (config.expirationDateTime !== undefined && config.expirationDateTime !== null && config.expirationDateTime !== "" ? String(config.expirationDateTime) : "2026-09-28T14:23:45.9356913Z");

  return {
    "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity",
    "id": boundId,
    "resource": "communications/onlineMeetings/getAllTranscripts",
    "applicationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "changeType": "created",
    "notificationUrl": "https://host.example.test/hooks/microsoft-teams",
    "expirationDateTime": boundExpirationdatetime,
    "latestSupportedTlsVersion": "v1_2",
    "notificationContentType": "application/json",
  };
}

function fakeTranscriptAllList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("transcript"),
        "meetingId": fake.id("MSo"),
        "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "createdDateTime": "2026-09-22T14:30:05.0000000Z",
        "endDateTime": "2026-09-22T14:30:10.0000000Z",
        "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "transcriptContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content",
        "meetingOrganizer": {
          "user": {
            "id": fake.id("u"),
            "displayName": "Ada Lovelace",
          },
        },
      },
    ],
  };
}

function fakeTranscriptGet({ config, fake }: FakeRequest): unknown {
  return {
    "id": (config.transcriptId !== undefined && config.transcriptId !== null && config.transcriptId !== "" ? String(config.transcriptId) : fake.id("transcript")),
    "meetingId": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
    "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "createdDateTime": "2026-09-22T14:30:05.0000000Z",
    "endDateTime": "2026-09-22T14:30:10.0000000Z",
    "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
    "transcriptContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content",
    "meetingOrganizer": {
      "user": {
        "id": fake.id("u"),
        "displayName": "Ada Lovelace",
      },
    },
  };
}

function fakeTranscriptList({ config, fake }: FakeRequest): unknown {
  return {
    "value": [
      {
        "id": fake.id("transcript"),
        "meetingId": (config.meetingId !== undefined && config.meetingId !== null && config.meetingId !== "" ? String(config.meetingId) : fake.id("MSo")),
        "callId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "createdDateTime": "2026-09-16T09:30:05.0000000Z",
        "endDateTime": "2026-09-16T09:30:10.0000000Z",
        "contentCorrelationId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "transcriptContentUrl": "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content",
        "meetingOrganizer": {
          "user": {
            "id": fake.id("u"),
            "displayName": "Ada Lovelace",
          },
        },
      },
    ],
  };
}

function fakeRecordingCreated({ config, fake }: FakeRequest): unknown {
  const boundSubscriptionid = `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`;
  const boundId = fake.id("recording");

  return {
    "value": [
      {
        "subscriptionId": boundSubscriptionid,
        "subscriptionExpirationDateTime": "2026-09-25T14:23:45.9356913Z",
        "changeType": "created",
        "resource": "users('ada-user-id')/onlineMeetings('MSoMeeting')/recordings('recording-id')",
        "tenantId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "clientState": "verified-before-injection",
        "resourceData": {
          "@odata.type": "#Microsoft.Graph.callRecording",
          "@odata.id": "users('ada-user-id')/onlineMeetings('MSoMeeting')/recordings('recording-id')",
          "id": boundId,
        },
      },
    ],
  };
}

function fakeTranscriptCreated({ config, fake }: FakeRequest): unknown {
  const boundSubscriptionid = `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`;
  const boundId = fake.id("transcript");

  return {
    "value": [
      {
        "subscriptionId": boundSubscriptionid,
        "subscriptionExpirationDateTime": "2026-09-25T14:23:45.9356913Z",
        "changeType": "created",
        "resource": "users('ada-user-id')/onlineMeetings('MSoMeeting')/transcripts('transcript-id')",
        "tenantId": `${fake.hex(8)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(4)}-${fake.hex(12)}`,
        "clientState": "verified-before-injection",
        "resourceData": {
          "@odata.type": "#Microsoft.Graph.callTranscript",
          "@odata.id": "users('ada-user-id')/onlineMeetings('MSoMeeting')/transcripts('transcript-id')",
          "id": boundId,
        },
      },
    ],
  };
}

export const microsoftTeamsFaker: ConnectorFaker = (operation, request) => {
  switch (operation) {
    case "ai_insight_get":
      return fakeAiInsightGet(request);

    case "ai_insight_list":
      return fakeAiInsightList(request);

    case "attendance_record_list":
      return fakeAttendanceRecordList(request);

    case "attendance_report_list":
      return fakeAttendanceReportList(request);

    case "meeting_create_or_get":
      return fakeMeetingCreateOrGet(request);

    case "meeting_create":
      return fakeMeetingCreate(request);

    case "meeting_delete":
      return fakeMeetingDelete(request);

    case "meeting_find":
      return fakeMeetingFind(request);

    case "meeting_get":
      return fakeMeetingGet(request);

    case "meeting_update":
      return fakeMeetingUpdate(request);

    case "recording_all_list":
      return fakeRecordingAllList(request);

    case "recording_get":
      return fakeRecordingGet(request);

    case "recording_list":
      return fakeRecordingList(request);

    case "subscription_create":
      return fakeSubscriptionCreate(request);

    case "subscription_delete":
      return fakeSubscriptionDelete(request);

    case "subscription_renew":
      return fakeSubscriptionRenew(request);

    case "transcript_all_list":
      return fakeTranscriptAllList(request);

    case "transcript_get":
      return fakeTranscriptGet(request);

    case "transcript_list":
      return fakeTranscriptList(request);

    case "recording_created":
      return fakeRecordingCreated(request);

    case "transcript_created":
      return fakeTranscriptCreated(request);

    default:
      // A faker asked for an operation it has no shape for must SAY so. Making
      // something up would produce a green run whose output silently has none
      // of the fields the author is about to reference.
      throw new Error(
        `microsoft_teams: no fake response is defined for "${operation}". ` +
          "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker " +
          "cannot be developed against, tested, or demonstrated.",
      );
  }
};
