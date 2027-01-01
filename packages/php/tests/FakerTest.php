<?php

declare(strict_types=1);

use ParticleAcademy\MicrosoftTeams\MicrosoftTeamsFaker;
use ParticleAcademy\Connectors\FakeValues;

/*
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
 * The golden fixtures — the SAME values the TypeScript and Python packages
 * assert.
 *
 * Bit-for-bit identical is the claim, and this is what checks it.
 * Cross-runtime drift does not fail loudly on its own: it completes, down one
 * path, with no error.
 */

it('ai_insight_get fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'ai_insight_get', $config));

    $faked = MicrosoftTeamsFaker::respond('ai_insight_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'insight_fake_1592a7a06db6',
        'callId' => '8212ea1f-357d-6df9-525a-fb65cee71598',
        'contentCorrelationId' => '5af02eda-ba43-3d8a-d2bc-7f04cee23dc7',
        'createdDateTime' => '2026-09-22T15:02:11.0000000Z',
        'endDateTime' => '2026-09-22T14:29:12.0000000Z',
        'meetingNotes' => [
            [
                'title' => 'Launch plan',
                'text' => 'The team agreed the launch date.',
                'subpoints' => [
                    [
                        'title' => 'Date',
                        'text' => 'Launch moves to the first week of October.',
                    ],
                ],
            ],
        ],
        'actionItems' => [
            [
                'title' => 'Send the brief',
                'text' => 'Send the launch brief to marketing.',
                'ownerDisplayName' => 'Ada Lovelace',
            ],
        ],
        'viewpoint' => [
            'mentionEvents' => [],
        ],
    ]);
});

it('ai_insight_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'ai_insight_list', $config));

    $faked = MicrosoftTeamsFaker::respond('ai_insight_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'insight_fake_0b41290ae26f',
                'callId' => 'bd5e889a-e5f2-ba6a-e314-40e36bfd9e07',
                'contentCorrelationId' => '5cc95f45-9319-a223-1d11-dffba933f16e',
                'createdDateTime' => '2026-09-22T15:02:11.0000000Z',
                'endDateTime' => '2026-09-22T14:29:12.0000000Z',
            ],
        ],
    ]);
});

it('attendance_record_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'attendance_record_list', $config));

    $faked = MicrosoftTeamsFaker::respond('attendance_record_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'c0f7f5c9-f797-ab38-4d1d-6b3899037b00',
                'emailAddress' => 'ada@example.test',
                'role' => 'Organizer',
                'totalAttendanceInSeconds' => 1701,
                'identity' => [
                    'id' => '842a5b01-2609-f6ad-5272-da469efb3aa6',
                    'displayName' => 'Ada Lovelace',
                    'tenantId' => '4ab96369-bc5a-b89b-c2d7-ddb062c8ecc8',
                ],
                'attendanceIntervals' => [
                    [
                        'joinDateTime' => '2026-09-22T14:00:51.0000000Z',
                        'leaveDateTime' => '2026-09-22T14:29:12.0000000Z',
                        'durationInSeconds' => 1701,
                    ],
                ],
            ],
        ],
    ]);
});

it('attendance_report_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'attendance_report_list', $config));

    $faked = MicrosoftTeamsFaker::respond('attendance_report_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => '3f43acb1-1060-44c9-f38a-ea77f09c98eb',
                'totalParticipantCount' => 3,
                'meetingStartDateTime' => '2026-09-22T14:00:51.0000000Z',
                'meetingEndDateTime' => '2026-09-22T14:29:12.0000000Z',
                'attendanceRecords' => [],
            ],
        ],
    ]);
});

it('meeting_create_or_get fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_create_or_get', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_create_or_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'MSo_fake_bc45222b1809',
        'subject' => 'Weekly sync',
        'startDateTime' => '2026-09-22T14:00:00Z',
        'endDateTime' => '2026-09-22T14:30:00Z',
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'allowRecording' => true,
        'allowTranscription' => true,
        'recordAutomatically' => false,
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => 'u_fake_057f009b48ee',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
        'externalId' => 'ext_fake_c1e966c24b1b',
    ]);
});

it('meeting_create fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_create', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_create', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'MSo_fake_6308b263ddd9',
        'creationDateTime' => '2026-09-16T09:00:00.0000000Z',
        'subject' => 'Weekly sync',
        'startDateTime' => '2026-09-22T14:00:00Z',
        'endDateTime' => '2026-09-22T14:30:00Z',
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => 'u_fake_9b718163c0eb',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
        'joinMeetingIdSettings' => [
            'joinMeetingId' => '223834363',
            'isPasscodeRequired' => false,
            'passcode' => '780731',
        ],
    ]);
});

it('meeting_delete fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_delete', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_delete', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([]);
});

it('meeting_find fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_find', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_find', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'MSo_fake_cb608b879810',
                'subject' => 'Weekly sync',
                'startDateTime' => '2026-09-22T14:00:00Z',
                'endDateTime' => '2026-09-22T14:30:00Z',
                'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
                'allowRecording' => true,
                'allowTranscription' => true,
                'recordAutomatically' => false,
                'participants' => [
                    'organizer' => [
                        'identity' => [
                            'user' => [
                                'id' => 'u_fake_dd53b431d16d',
                                'displayName' => 'Ada Lovelace',
                            ],
                        ],
                    ],
                ],
            ],
        ],
    ]);
});

it('meeting_get fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_get', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'MSo_fake_f0a34ec0b61b',
        'subject' => 'Weekly sync',
        'startDateTime' => '2026-09-22T14:00:00Z',
        'endDateTime' => '2026-09-22T14:30:00Z',
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => 'u_fake_2bb0c3ad4b6a',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('meeting_update fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'meeting_update', $config));

    $faked = MicrosoftTeamsFaker::respond('meeting_update', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'MSo_fake_cd0efee24884',
        'subject' => 'Weekly sync',
        'startDateTime' => '2026-09-22T14:00:00Z',
        'endDateTime' => '2026-09-22T14:30:00Z',
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'allowRecording' => true,
        'allowTranscription' => true,
        'recordAutomatically' => false,
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => 'u_fake_cb719e27ee15',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('recording_all_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'recording_all_list', $config));

    $faked = MicrosoftTeamsFaker::respond('recording_all_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'recording_fake_42058c1f8344',
                'meetingId' => 'MSo_fake_c76b867b4333',
                'callId' => '66650a98-21fb-5236-714a-4c71e5ed6943',
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => '0b0a3404-fcd8-5517-756a-abc1caf1c16b',
                'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => 'u_fake_c76d780c65f5',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('recording_get fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'recording_get', $config));

    $faked = MicrosoftTeamsFaker::respond('recording_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'recording_fake_29321d9e3abc',
        'meetingId' => 'MSo_fake_3f334f518df1',
        'callId' => '05c512dc-5446-8d30-8051-480057bb1c15',
        'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
        'endDateTime' => '2026-09-22T14:30:10.0000000Z',
        'contentCorrelationId' => '1c7e18e6-3334-a8de-143c-c27f2f8ad641',
        'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
        'meetingOrganizer' => [
            'user' => [
                'id' => 'u_fake_f77813f355c7',
                'displayName' => 'Ada Lovelace',
            ],
        ],
    ]);
});

it('recording_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'recording_list', $config));

    $faked = MicrosoftTeamsFaker::respond('recording_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'recording_fake_c8c0bd43327e',
                'meetingId' => 'MSo_fake_107306c965e9',
                'callId' => 'd5060419-a520-c96e-25b9-db4e2316fab1',
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => '7103d410-7bbb-defc-6471-a312bbb578e8',
                'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => 'u_fake_2a5588a5f36d',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('subscription_create fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'subscription_create', $config));

    $faked = MicrosoftTeamsFaker::respond('subscription_create', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        '@odata.context' => 'https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity',
        'id' => '035650d6-e0d2-5c19-859b-11d4112fedc6',
        'resource' => 'communications/onlineMeetings/getAllTranscripts',
        'applicationId' => '098b8017-48a2-1ee1-139c-79649799996f',
        'changeType' => 'created',
        'clientState' => 'cs_fake_44af9a83480b',
        'notificationUrl' => 'https://host.example.test/hooks/microsoft-teams',
        'expirationDateTime' => '2026-09-25T14:23:45.9356913Z',
        'creatorId' => '65d278a4-721b-0f48-ad74-ad71c21c3373',
        'latestSupportedTlsVersion' => 'v1_2',
        'notificationContentType' => 'application/json',
    ]);
});

it('subscription_delete fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'subscription_delete', $config));

    $faked = MicrosoftTeamsFaker::respond('subscription_delete', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([]);
});

it('subscription_renew fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'subscription_renew', $config));

    $faked = MicrosoftTeamsFaker::respond('subscription_renew', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        '@odata.context' => 'https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity',
        'id' => '3984f228-5ff5-7171-9d84-dfdd59b4e997',
        'resource' => 'communications/onlineMeetings/getAllTranscripts',
        'applicationId' => '479d6414-88ed-aae9-fd5c-73f510f7ec98',
        'changeType' => 'created',
        'notificationUrl' => 'https://host.example.test/hooks/microsoft-teams',
        'expirationDateTime' => '2026-09-28T14:23:45.9356913Z',
        'latestSupportedTlsVersion' => 'v1_2',
        'notificationContentType' => 'application/json',
    ]);
});

it('transcript_all_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'transcript_all_list', $config));

    $faked = MicrosoftTeamsFaker::respond('transcript_all_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'transcript_fake_4c9fe496b1a2',
                'meetingId' => 'MSo_fake_62638da86906',
                'callId' => 'b8c53422-d66e-b5cc-26fa-3f928e4fa530',
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => 'd9187de8-0207-bd27-7552-f595ce7bc70b',
                'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => 'u_fake_5c7a3e7a6d1b',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('transcript_get fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'transcript_get', $config));

    $faked = MicrosoftTeamsFaker::respond('transcript_get', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'id' => 'transcript_fake_1f77043201d6',
        'meetingId' => 'MSo_fake_f96baf691c5f',
        'callId' => 'db894ce3-b0bf-f97b-06d4-41320baf08ba',
        'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
        'endDateTime' => '2026-09-22T14:30:10.0000000Z',
        'contentCorrelationId' => '249dc9d1-2953-76df-065e-e85fba73fd2b',
        'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
        'meetingOrganizer' => [
            'user' => [
                'id' => 'u_fake_9f7016472aaf',
                'displayName' => 'Ada Lovelace',
            ],
        ],
    ]);
});

it('transcript_list fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'transcript_list', $config));

    $faked = MicrosoftTeamsFaker::respond('transcript_list', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'id' => 'transcript_fake_a534ca11b2a8',
                'meetingId' => 'MSo_fake_2c288a2890df',
                'callId' => '76ab17c4-9e20-df10-a83a-819cf75ef190',
                'createdDateTime' => '2026-09-16T09:30:05.0000000Z',
                'endDateTime' => '2026-09-16T09:30:10.0000000Z',
                'contentCorrelationId' => '560727e9-edb1-5a5f-7b71-12ca35dbda5e',
                'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => 'u_fake_4ff234142766',
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ]);
});

it('recording_created fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'recording_created', $config));

    $faked = MicrosoftTeamsFaker::respond('recording_created', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'subscriptionId' => '2be8dde0-3acc-1ef1-7e03-e3845e24605d',
                'subscriptionExpirationDateTime' => '2026-09-25T14:23:45.9356913Z',
                'changeType' => 'created',
                'resource' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/recordings(\'recording-id\')',
                'tenantId' => 'ced2597d-3a4a-05e5-561b-aab88b87c2ce',
                'clientState' => 'verified-before-injection',
                'resourceData' => [
                    '@odata.type' => '#Microsoft.Graph.callRecording',
                    '@odata.id' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/recordings(\'recording-id\')',
                    'id' => 'recording_fake_74a540424900',
                ],
            ],
        ],
    ]);
});

it('transcript_created fakes the shape Microsoft Teams publishes', function () {
    $config = [];
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'transcript_created', $config));

    $faked = MicrosoftTeamsFaker::respond('transcript_created', ['config' => $config, 'fake' => $fake]);

    // Through JSON and back, because a faked EMPTY object is a stdClass — the only
    // PHP value that spells `{}` on the wire — and `toBe` compares objects by
    // identity. This asserts the VALUES; the `{}`-versus-`[]` spelling is what
    // weaver's cross-runtime parity suite asserts, byte for byte.
    $faked = json_decode((string) json_encode($faked), true, 512, JSON_THROW_ON_ERROR);

    expect($faked)->toBe([
        'value' => [
            [
                'subscriptionId' => 'e422b836-d7a0-759b-8a0f-bd574bb1d009',
                'subscriptionExpirationDateTime' => '2026-09-25T14:23:45.9356913Z',
                'changeType' => 'created',
                'resource' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/transcripts(\'transcript-id\')',
                'tenantId' => '4bef3747-0df7-a137-7acf-109895974764',
                'clientState' => 'verified-before-injection',
                'resourceData' => [
                    '@odata.type' => '#Microsoft.Graph.callTranscript',
                    '@odata.id' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/transcripts(\'transcript-id\')',
                    'id' => 'transcript_fake_299c717d51c3',
                ],
            ],
        ],
    ]);
});

it('throws for an operation with no fixture rather than inventing a shape', function () {
    $fake = new FakeValues(FakeValues::seedForCall('microsoft_teams', 'no_such_operation', []));

    expect(fn () => MicrosoftTeamsFaker::respond('no_such_operation', ['config' => [], 'fake' => $fake]))
        ->toThrow(InvalidArgumentException::class);
});
