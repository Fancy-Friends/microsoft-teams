# GENERATED FILE — do not edit.
#
# Emitted from provider/fixtures/ by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/fixtures/ (or weaver's template/) and regenerate:
#
# npm run provider -- microsoft_teams

"""The Microsoft Teams faker.

Bit-for-bit identical to the TypeScript and PHP fakers: the same FNV-1a seed
and the same xorshift32 sequence, so a golden fixture asserts the exact
faked payload and ALL THREE runtimes have to produce it. That turns the
faker into a parity test rather than a convenience — which matters, because
cross-runtime drift does not fail loudly. It completes, down one path, with
no error.
"""

from __future__ import annotations

from typing import Any

from ._fake import FakeValues


def _as_number(value: Any) -> float | None:
    """The coercion an `"as": "integer" | "number"` config binding uses: a value
    that IS a number, never int(float(...))'s uncaught ValueError on one that
    merely looks like text (a text field's auto-generated example, before an
    author has typed a real one).
    """
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _ai_insight_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            str(_v)
            if (_v := config.get("aiInsightId")) is not None and _v != ""
            else fake.id("insight")
        ),
        "callId": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "contentCorrelationId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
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
    }


def _ai_insight_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("insight"),
                "callId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "contentCorrelationId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "createdDateTime": "2026-09-22T15:02:11.0000000Z",
                "endDateTime": "2026-09-22T14:29:12.0000000Z",
            },
        ],
    }


def _attendance_record_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "emailAddress": "ada@example.test",
                "role": "Organizer",
                "totalAttendanceInSeconds": 1701,
                "identity": {
                    "id": "-".join(
                        [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                    ),
                    "displayName": "Ada Lovelace",
                    "tenantId": "-".join(
                        [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                    ),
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
    }


def _attendance_report_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "totalParticipantCount": 3,
                "meetingStartDateTime": "2026-09-22T14:00:51.0000000Z",
                "meetingEndDateTime": "2026-09-22T14:29:12.0000000Z",
                "attendanceRecords": [],
            },
        ],
    }


def _meeting_create_or_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": fake.id("MSo"),
        "subject": (
            str(_v)
            if (_v := config.get("subject")) is not None and _v != ""
            else "Weekly sync"
        ),
        "startDateTime": "2026-09-22T14:00:00Z",
        "endDateTime": "2026-09-22T14:30:00Z",
        "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
        "allowRecording": True,
        "allowTranscription": True,
        "recordAutomatically": False,
        "participants": {
            "organizer": {
                "identity": {
                    "user": {
                        "id": (
                            str(_v)
                            if (_v := config.get("userId")) is not None and _v != ""
                            else fake.id("u")
                        ),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        },
        "externalId": (
            str(_v)
            if (_v := config.get("externalId")) is not None and _v != ""
            else fake.id("ext")
        ),
    }


def _meeting_create(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": fake.id("MSo"),
        "creationDateTime": "2026-09-16T09:00:00.0000000Z",
        "subject": (
            str(_v)
            if (_v := config.get("subject")) is not None and _v != ""
            else "Weekly sync"
        ),
        "startDateTime": (
            str(_v)
            if (_v := config.get("startDateTime")) is not None and _v != ""
            else "2026-09-22T14:00:00Z"
        ),
        "endDateTime": (
            str(_v)
            if (_v := config.get("endDateTime")) is not None and _v != ""
            else "2026-09-22T14:30:00Z"
        ),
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
            "joinMeetingId": "".join(str(fake.int(0, 9)) for _ in range(9)),
            "isPasscodeRequired": (
                bool(_v)
                if (_v := config.get("passcodeRequired")) is not None and _v != ""
                else False
            ),
            "passcode": "".join(str(fake.int(0, 9)) for _ in range(6)),
        },
    }


def _meeting_delete(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _meeting_find(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("MSo"),
                "subject": "Weekly sync",
                "startDateTime": "2026-09-22T14:00:00Z",
                "endDateTime": "2026-09-22T14:30:00Z",
                "joinWebUrl": (
                                  "https://teams.microsoft.com/l/meetup-join/19%3ameeting_ab"
                                  "c123%40thread.v2/0"
                              ),
                "allowRecording": True,
                "allowTranscription": True,
                "recordAutomatically": False,
                "participants": {
                    "organizer": {
                        "identity": {
                            "user": {
                                "id": (
                                    str(_v)
                                    if (_v := config.get("userId")) is not None and _v != ""
                                    else fake.id("u")
                                ),
                                "displayName": "Ada Lovelace",
                            },
                        },
                    },
                },
            },
        ],
    }


def _meeting_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            str(_v)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else fake.id("MSo")
        ),
        "subject": "Weekly sync",
        "startDateTime": "2026-09-22T14:00:00Z",
        "endDateTime": "2026-09-22T14:30:00Z",
        "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
        "participants": {
            "organizer": {
                "identity": {
                    "user": {
                        "id": (
                            str(_v)
                            if (_v := config.get("userId")) is not None and _v != ""
                            else fake.id("u")
                        ),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        },
    }


def _meeting_update(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            str(_v)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else fake.id("MSo")
        ),
        "subject": "Weekly sync",
        "startDateTime": "2026-09-22T14:00:00Z",
        "endDateTime": "2026-09-22T14:30:00Z",
        "joinWebUrl": "https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0",
        "allowRecording": True,
        "allowTranscription": True,
        "recordAutomatically": False,
        "participants": {
            "organizer": {
                "identity": {
                    "user": {
                        "id": (
                            str(_v)
                            if (_v := config.get("userId")) is not None and _v != ""
                            else fake.id("u")
                        ),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        },
    }


def _recording_all_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("recording"),
                "meetingId": fake.id("MSo"),
                "callId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "createdDateTime": "2026-09-22T14:30:05.0000000Z",
                "endDateTime": "2026-09-22T14:30:10.0000000Z",
                "contentCorrelationId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "recordingContentUrl": (
                                           "https://graph.microsoft.com/v1.0/users/u/onlineM"
                                           "eetings/m/recordings/t/content"
                                       ),
                "meetingOrganizer": {
                    "user": {
                        "id": fake.id("u"),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        ],
    }


def _recording_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            str(_v)
            if (_v := config.get("recordingId")) is not None and _v != ""
            else fake.id("recording")
        ),
        "meetingId": (
            str(_v)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else fake.id("MSo")
        ),
        "callId": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "createdDateTime": "2026-09-22T14:30:05.0000000Z",
        "endDateTime": "2026-09-22T14:30:10.0000000Z",
        "contentCorrelationId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
        "recordingContentUrl": (
                                   "https://graph.microsoft.com/v1.0/users/u/onlineMeetings/"
                                   "m/recordings/t/content"
                               ),
        "meetingOrganizer": {
            "user": {
                "id": fake.id("u"),
                "displayName": "Ada Lovelace",
            },
        },
    }


def _recording_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("recording"),
                "meetingId": (
                    str(_v)
                    if (_v := config.get("meetingId")) is not None and _v != ""
                    else fake.id("MSo")
                ),
                "callId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "createdDateTime": "2026-09-22T14:30:05.0000000Z",
                "endDateTime": "2026-09-22T14:30:10.0000000Z",
                "contentCorrelationId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "recordingContentUrl": (
                                           "https://graph.microsoft.com/v1.0/users/u/onlineM"
                                           "eetings/m/recordings/t/content"
                                       ),
                "meetingOrganizer": {
                    "user": {
                        "id": fake.id("u"),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        ],
    }


def _subscription_create(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_resource = (
        str(_v)
        if (_v := config.get("resource")) is not None and _v != ""
        else "communications/onlineMeetings/getAllTranscripts"
    )
    bound_notificationurl = (
        str(_v)
        if (_v := config.get("notificationUrl")) is not None and _v != ""
        else "https://host.example.test/hooks/microsoft-teams"
    )
    bound_clientstate = (
        str(_v)
        if (_v := config.get("clientState")) is not None and _v != ""
        else fake.id("cs")
    )

    return {
        "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity",
        "id": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "resource": bound_resource,
        "applicationId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
        "changeType": "created",
        "clientState": bound_clientstate,
        "notificationUrl": bound_notificationurl,
        "expirationDateTime": "2026-09-25T14:23:45.9356913Z",
        "creatorId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
        "latestSupportedTlsVersion": "v1_2",
        "notificationContentType": "application/json",
    }


def _subscription_delete(config: dict[str, Any], fake: FakeValues) -> Any:
    return {}


def _subscription_renew(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_id = (
        str(_v)
        if (_v := config.get("id")) is not None and _v != ""
        else "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)])
    )
    bound_expirationdatetime = (
        str(_v)
        if (_v := config.get("expirationDateTime")) is not None and _v != ""
        else "2026-09-28T14:23:45.9356913Z"
    )

    return {
        "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity",
        "id": bound_id,
        "resource": "communications/onlineMeetings/getAllTranscripts",
        "applicationId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
        "changeType": "created",
        "notificationUrl": "https://host.example.test/hooks/microsoft-teams",
        "expirationDateTime": bound_expirationdatetime,
        "latestSupportedTlsVersion": "v1_2",
        "notificationContentType": "application/json",
    }


def _transcript_all_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("transcript"),
                "meetingId": fake.id("MSo"),
                "callId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "createdDateTime": "2026-09-22T14:30:05.0000000Z",
                "endDateTime": "2026-09-22T14:30:10.0000000Z",
                "contentCorrelationId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "transcriptContentUrl": (
                                            "https://graph.microsoft.com/v1.0/users/u/online"
                                            "Meetings/m/transcripts/t/content"
                                        ),
                "meetingOrganizer": {
                    "user": {
                        "id": fake.id("u"),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        ],
    }


def _transcript_get(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "id": (
            str(_v)
            if (_v := config.get("transcriptId")) is not None and _v != ""
            else fake.id("transcript")
        ),
        "meetingId": (
            str(_v)
            if (_v := config.get("meetingId")) is not None and _v != ""
            else fake.id("MSo")
        ),
        "callId": "-".join([fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]),
        "createdDateTime": "2026-09-22T14:30:05.0000000Z",
        "endDateTime": "2026-09-22T14:30:10.0000000Z",
        "contentCorrelationId": "-".join(
            [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
        ),
        "transcriptContentUrl": (
                                    "https://graph.microsoft.com/v1.0/users/u/onlineMeetings"
                                    "/m/transcripts/t/content"
                                ),
        "meetingOrganizer": {
            "user": {
                "id": fake.id("u"),
                "displayName": "Ada Lovelace",
            },
        },
    }


def _transcript_list(config: dict[str, Any], fake: FakeValues) -> Any:
    return {
        "value": [
            {
                "id": fake.id("transcript"),
                "meetingId": (
                    str(_v)
                    if (_v := config.get("meetingId")) is not None and _v != ""
                    else fake.id("MSo")
                ),
                "callId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "createdDateTime": "2026-09-16T09:30:05.0000000Z",
                "endDateTime": "2026-09-16T09:30:10.0000000Z",
                "contentCorrelationId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "transcriptContentUrl": (
                                            "https://graph.microsoft.com/v1.0/users/u/online"
                                            "Meetings/m/transcripts/t/content"
                                        ),
                "meetingOrganizer": {
                    "user": {
                        "id": fake.id("u"),
                        "displayName": "Ada Lovelace",
                    },
                },
            },
        ],
    }


def _recording_created(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_subscriptionid = "-".join(
        [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
    )
    bound_id = fake.id("recording")

    return {
        "value": [
            {
                "subscriptionId": bound_subscriptionid,
                "subscriptionExpirationDateTime": "2026-09-25T14:23:45.9356913Z",
                "changeType": "created",
                "resource": (
                                "users('ada-user-id')/onlineMeetings('MSoMeeting')/recording"
                                "s('recording-id')"
                            ),
                "tenantId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "clientState": "verified-before-injection",
                "resourceData": {
                    "@odata.type": "#Microsoft.Graph.callRecording",
                    "@odata.id": (
                                     "users('ada-user-id')/onlineMeetings('MSoMeeting')/reco"
                                     "rdings('recording-id')"
                                 ),
                    "id": bound_id,
                },
            },
        ],
    }


def _transcript_created(config: dict[str, Any], fake: FakeValues) -> Any:
    bound_subscriptionid = "-".join(
        [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
    )
    bound_id = fake.id("transcript")

    return {
        "value": [
            {
                "subscriptionId": bound_subscriptionid,
                "subscriptionExpirationDateTime": "2026-09-25T14:23:45.9356913Z",
                "changeType": "created",
                "resource": (
                                "users('ada-user-id')/onlineMeetings('MSoMeeting')/transcrip"
                                "ts('transcript-id')"
                            ),
                "tenantId": "-".join(
                    [fake.hex(8), fake.hex(4), fake.hex(4), fake.hex(4), fake.hex(12)]
                ),
                "clientState": "verified-before-injection",
                "resourceData": {
                    "@odata.type": "#Microsoft.Graph.callTranscript",
                    "@odata.id": (
                                     "users('ada-user-id')/onlineMeetings('MSoMeeting')/tran"
                                     "scripts('transcript-id')"
                                 ),
                    "id": bound_id,
                },
            },
        ],
    }


def respond(operation: str, request: dict[str, Any]) -> Any:
    """Dispatch to the fixture for one operation."""
    config: dict[str, Any] = request.get("config") or {}
    fake: FakeValues = request["fake"]

    if operation == "ai_insight_get":
        return _ai_insight_get(config, fake)

    if operation == "ai_insight_list":
        return _ai_insight_list(config, fake)

    if operation == "attendance_record_list":
        return _attendance_record_list(config, fake)

    if operation == "attendance_report_list":
        return _attendance_report_list(config, fake)

    if operation == "meeting_create_or_get":
        return _meeting_create_or_get(config, fake)

    if operation == "meeting_create":
        return _meeting_create(config, fake)

    if operation == "meeting_delete":
        return _meeting_delete(config, fake)

    if operation == "meeting_find":
        return _meeting_find(config, fake)

    if operation == "meeting_get":
        return _meeting_get(config, fake)

    if operation == "meeting_update":
        return _meeting_update(config, fake)

    if operation == "recording_all_list":
        return _recording_all_list(config, fake)

    if operation == "recording_get":
        return _recording_get(config, fake)

    if operation == "recording_list":
        return _recording_list(config, fake)

    if operation == "subscription_create":
        return _subscription_create(config, fake)

    if operation == "subscription_delete":
        return _subscription_delete(config, fake)

    if operation == "subscription_renew":
        return _subscription_renew(config, fake)

    if operation == "transcript_all_list":
        return _transcript_all_list(config, fake)

    if operation == "transcript_get":
        return _transcript_get(config, fake)

    if operation == "transcript_list":
        return _transcript_list(config, fake)

    if operation == "recording_created":
        return _recording_created(config, fake)

    if operation == "transcript_created":
        return _transcript_created(config, fake)

    # A faker asked for an operation it has no shape for must SAY so. Making
    # something up would produce a green run whose output silently has none of
    # the fields the author is about to reference.
    raise ValueError(
        f'microsoft_teams: no fake response is defined for "{operation}". '
        "Add a fixture under provider/fixtures/ and regenerate — a connector without a faker "
        "cannot be developed against, tested, or demonstrated."
    )
