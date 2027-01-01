<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams;

use ParticleAcademy\Connectors\FakeRequest;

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
 * The Microsoft Teams faker — the PHP twin of the js package's `src/faker.ts`.
 *
 * Bit-for-bit identical: the same FNV-1a seed and the same xorshift32
 * sequence, so a golden fixture asserts the exact faked payload and BOTH
 * runtimes have to produce it. That turns the faker into a parity test rather
 * than a convenience.
 */
final class MicrosoftTeamsFaker
{
    /** @param array<string,mixed> $request */
    public static function respond(string $operation, array $request): mixed
    {
        /** @var array<string,mixed> $config */
        $config = $request['config'] ?? [];
        /** @var FakeValuesLike $fake */
        $fake = $request['fake'];

        return match ($operation) {
            'ai_insight_get' => self::AiInsightGet($config, $fake),
            'ai_insight_list' => self::AiInsightList($config, $fake),
            'attendance_record_list' => self::AttendanceRecordList($config, $fake),
            'attendance_report_list' => self::AttendanceReportList($config, $fake),
            'meeting_create_or_get' => self::MeetingCreateOrGet($config, $fake),
            'meeting_create' => self::MeetingCreate($config, $fake),
            'meeting_delete' => self::MeetingDelete($config, $fake),
            'meeting_find' => self::MeetingFind($config, $fake),
            'meeting_get' => self::MeetingGet($config, $fake),
            'meeting_update' => self::MeetingUpdate($config, $fake),
            'recording_all_list' => self::RecordingAllList($config, $fake),
            'recording_get' => self::RecordingGet($config, $fake),
            'recording_list' => self::RecordingList($config, $fake),
            'subscription_create' => self::SubscriptionCreate($config, $fake),
            'subscription_delete' => self::SubscriptionDelete($config, $fake),
            'subscription_renew' => self::SubscriptionRenew($config, $fake),
            'transcript_all_list' => self::TranscriptAllList($config, $fake),
            'transcript_get' => self::TranscriptGet($config, $fake),
            'transcript_list' => self::TranscriptList($config, $fake),
            'recording_created' => self::RecordingCreated($config, $fake),
            'transcript_created' => self::TranscriptCreated($config, $fake),
            default => throw new \InvalidArgumentException(
                // A faker asked for an operation it has no shape for must SAY so.
                // Making something up would produce a green run whose output
                // silently has none of the fields the author is about to reference.
                'microsoft_teams: no fake response is defined for "'.$operation.'". '
                    .'Add a fixture under provider/fixtures/ and regenerate — a connector without a faker '
                    .'cannot be developed against, tested, or demonstrated.'
            ),
        };
    }

    /** @param array<string,mixed> $config */
    private static function AiInsightGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['aiInsightId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('insight')),
        'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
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
    ];
    }

    /** @param array<string,mixed> $config */
    private static function AiInsightList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('insight'),
                'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'createdDateTime' => '2026-09-22T15:02:11.0000000Z',
                'endDateTime' => '2026-09-22T14:29:12.0000000Z',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function AttendanceRecordList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'emailAddress' => 'ada@example.test',
                'role' => 'Organizer',
                'totalAttendanceInSeconds' => 1701,
                'identity' => [
                    'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                    'displayName' => 'Ada Lovelace',
                    'tenantId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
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
    ];
    }

    /** @param array<string,mixed> $config */
    private static function AttendanceReportList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'totalParticipantCount' => 3,
                'meetingStartDateTime' => '2026-09-22T14:00:51.0000000Z',
                'meetingEndDateTime' => '2026-09-22T14:29:12.0000000Z',
                'attendanceRecords' => [],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingCreateOrGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => $fake->id('MSo'),
        'subject' => ((($v = $config['subject'] ?? null) !== null && $v !== '') ? (string) $v : 'Weekly sync'),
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
                        'id' => ((($v = $config['userId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('u')),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
        'externalId' => ((($v = $config['externalId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('ext')),
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingCreate(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => $fake->id('MSo'),
        'creationDateTime' => '2026-09-16T09:00:00.0000000Z',
        'subject' => ((($v = $config['subject'] ?? null) !== null && $v !== '') ? (string) $v : 'Weekly sync'),
        'startDateTime' => ((($v = $config['startDateTime'] ?? null) !== null && $v !== '') ? (string) $v : '2026-09-22T14:00:00Z'),
        'endDateTime' => ((($v = $config['endDateTime'] ?? null) !== null && $v !== '') ? (string) $v : '2026-09-22T14:30:00Z'),
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => $fake->id('u'),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
        'joinMeetingIdSettings' => [
            'joinMeetingId' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 9))),
            'isPasscodeRequired' => ((($v = $config['passcodeRequired'] ?? null) !== null && $v !== '') ? (bool) $v : false),
            'passcode' => implode('', array_map(static fn (): int => $fake->int(0, 9), range(1, 6))),
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingDelete(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function MeetingFind(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('MSo'),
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
                                'id' => ((($v = $config['userId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('u')),
                                'displayName' => 'Ada Lovelace',
                            ],
                        ],
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
        'subject' => 'Weekly sync',
        'startDateTime' => '2026-09-22T14:00:00Z',
        'endDateTime' => '2026-09-22T14:30:00Z',
        'joinWebUrl' => 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc123%40thread.v2/0',
        'participants' => [
            'organizer' => [
                'identity' => [
                    'user' => [
                        'id' => ((($v = $config['userId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('u')),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function MeetingUpdate(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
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
                        'id' => ((($v = $config['userId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('u')),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordingAllList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('recording'),
                'meetingId' => $fake->id('MSo'),
                'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => $fake->id('u'),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordingGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['recordingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('recording')),
        'meetingId' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
        'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
        'endDateTime' => '2026-09-22T14:30:10.0000000Z',
        'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
        'meetingOrganizer' => [
            'user' => [
                'id' => $fake->id('u'),
                'displayName' => 'Ada Lovelace',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordingList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('recording'),
                'meetingId' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
                'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'recordingContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/recordings/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => $fake->id('u'),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function SubscriptionCreate(array $config, mixed $fake): array|\stdClass
    {
        $boundResource = ((($v = $config['resource'] ?? null) !== null && $v !== '') ? (string) $v : 'communications/onlineMeetings/getAllTranscripts');
        $boundNotificationurl = ((($v = $config['notificationUrl'] ?? null) !== null && $v !== '') ? (string) $v : 'https://host.example.test/hooks/microsoft-teams');
        $boundClientstate = ((($v = $config['clientState'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('cs'));

        return [
        '@odata.context' => 'https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity',
        'id' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'resource' => $boundResource,
        'applicationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'changeType' => 'created',
        'clientState' => $boundClientstate,
        'notificationUrl' => $boundNotificationurl,
        'expirationDateTime' => '2026-09-25T14:23:45.9356913Z',
        'creatorId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'latestSupportedTlsVersion' => 'v1_2',
        'notificationContentType' => 'application/json',
    ];
    }

    /** @param array<string,mixed> $config */
    private static function SubscriptionDelete(array $config, mixed $fake): array|\stdClass
    {
        return new \stdClass();
    }

    /** @param array<string,mixed> $config */
    private static function SubscriptionRenew(array $config, mixed $fake): array|\stdClass
    {
        $boundId = ((($v = $config['id'] ?? null) !== null && $v !== '') ? (string) $v : $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12));
        $boundExpirationdatetime = ((($v = $config['expirationDateTime'] ?? null) !== null && $v !== '') ? (string) $v : '2026-09-28T14:23:45.9356913Z');

        return [
        '@odata.context' => 'https://graph.microsoft.com/v1.0/$metadata#subscriptions/$entity',
        'id' => $boundId,
        'resource' => 'communications/onlineMeetings/getAllTranscripts',
        'applicationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'changeType' => 'created',
        'notificationUrl' => 'https://host.example.test/hooks/microsoft-teams',
        'expirationDateTime' => $boundExpirationdatetime,
        'latestSupportedTlsVersion' => 'v1_2',
        'notificationContentType' => 'application/json',
    ];
    }

    /** @param array<string,mixed> $config */
    private static function TranscriptAllList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('transcript'),
                'meetingId' => $fake->id('MSo'),
                'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
                'endDateTime' => '2026-09-22T14:30:10.0000000Z',
                'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => $fake->id('u'),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function TranscriptGet(array $config, mixed $fake): array|\stdClass
    {
        return [
        'id' => ((($v = $config['transcriptId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('transcript')),
        'meetingId' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
        'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'createdDateTime' => '2026-09-22T14:30:05.0000000Z',
        'endDateTime' => '2026-09-22T14:30:10.0000000Z',
        'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
        'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
        'meetingOrganizer' => [
            'user' => [
                'id' => $fake->id('u'),
                'displayName' => 'Ada Lovelace',
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function TranscriptList(array $config, mixed $fake): array|\stdClass
    {
        return [
        'value' => [
            [
                'id' => $fake->id('transcript'),
                'meetingId' => ((($v = $config['meetingId'] ?? null) !== null && $v !== '') ? (string) $v : $fake->id('MSo')),
                'callId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'createdDateTime' => '2026-09-16T09:30:05.0000000Z',
                'endDateTime' => '2026-09-16T09:30:10.0000000Z',
                'contentCorrelationId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'transcriptContentUrl' => 'https://graph.microsoft.com/v1.0/users/u/onlineMeetings/m/transcripts/t/content',
                'meetingOrganizer' => [
                    'user' => [
                        'id' => $fake->id('u'),
                        'displayName' => 'Ada Lovelace',
                    ],
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function RecordingCreated(array $config, mixed $fake): array|\stdClass
    {
        $boundSubscriptionid = $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12);
        $boundId = $fake->id('recording');

        return [
        'value' => [
            [
                'subscriptionId' => $boundSubscriptionid,
                'subscriptionExpirationDateTime' => '2026-09-25T14:23:45.9356913Z',
                'changeType' => 'created',
                'resource' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/recordings(\'recording-id\')',
                'tenantId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'clientState' => 'verified-before-injection',
                'resourceData' => [
                    '@odata.type' => '#Microsoft.Graph.callRecording',
                    '@odata.id' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/recordings(\'recording-id\')',
                    'id' => $boundId,
                ],
            ],
        ],
    ];
    }

    /** @param array<string,mixed> $config */
    private static function TranscriptCreated(array $config, mixed $fake): array|\stdClass
    {
        $boundSubscriptionid = $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12);
        $boundId = $fake->id('transcript');

        return [
        'value' => [
            [
                'subscriptionId' => $boundSubscriptionid,
                'subscriptionExpirationDateTime' => '2026-09-25T14:23:45.9356913Z',
                'changeType' => 'created',
                'resource' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/transcripts(\'transcript-id\')',
                'tenantId' => $fake->hex(8).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(4).'-'.$fake->hex(12),
                'clientState' => 'verified-before-injection',
                'resourceData' => [
                    '@odata.type' => '#Microsoft.Graph.callTranscript',
                    '@odata.id' => 'users(\'ada-user-id\')/onlineMeetings(\'MSoMeeting\')/transcripts(\'transcript-id\')',
                    'id' => $boundId,
                ],
            ],
        ],
    ];
    }
}
