<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Actions;

use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/transcript-all-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/transcript-all-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * List every transcript of the meetings one user organised, in a time window.
 *
 * GET
 * /v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})
 * —
 * https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getalltranscripts?view=graph-rest-1.0
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Microsoft Teams or calls the faker.
 */
final class TranscriptAllList
{
    public const OPERATION = 'transcript_all_list';
    public const METHOD = 'GET';
    public const PATH = '/v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId=\'{userId}\',startDateTime={startDateTime},endDateTime={endDateTime})';
    public const SIDE_EFFECTS = 'none';

    /**
     * Build the JSON body for one call.
     *
     * Validation fails loudly and specifically here, rather than three frames
     * later as an "invalid request" from Microsoft Teams.
     *
     * @param array<string,mixed> $config
     * An EMPTY body is `{}`, not `[]` — and PHP cannot tell those apart, because
     * both are `array()` and `json_encode` picks the list. So an empty one is
     * returned as an object. TypeScript and Python have no such ambiguity, which
     * is why this is a difference only the byte-parity suite can see.
     *
     * @return array<string,mixed>|\stdClass
     */
    public static function body(array $config): array|\stdClass
    {
        if (($config['userId'] ?? null) === null || ($config['userId'] ?? null) === '') {
            throw new ConnectorConfigException('transcript_all_list: "userId" is required (User ID).');
        }

        if (($config['startDateTime'] ?? null) === null || ($config['startDateTime'] ?? null) === '') {
            throw new ConnectorConfigException('transcript_all_list: "startDateTime" is required (From).');
        }

        if (($config['endDateTime'] ?? null) === null || ($config['endDateTime'] ?? null) === '') {
            throw new ConnectorConfigException('transcript_all_list: "endDateTime" is required (To).');
        }

        $top = $config['top'] ?? null;
        if (($top !== null && $top !== '') && ! (is_numeric($top) && (float) $top === floor((float) $top))) {
            throw new ConnectorConfigException(
                'transcript_all_list: "top" must be a integer, got '.json_encode($top).'.'
            );
        }

        $body = [];

        $value = $config['top'] ?? null;
        if ($value !== null && $value !== '') {
            $body['$top'] = (int) $value;
        }

        $value = $config['skipToken'] ?? null;
        if ($value !== null && $value !== '') {
            $body['$skiptoken'] = (string) $value;
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }

    /**
     * The request path, with each config value URL-ENCODED into it.
     *
     * `PATH` above is the TEMPLATE, which is what the descriptor advertises;
     * this is what a caller sends. A value interpolated raw changes which URL
     * is called — a range like `Sheet1!A:B` or a sheet named `Q1/Q2` — and the
     * provider answers 404 about the document rather than about the encoding.
     *
     * @param array<string,mixed> $config
     */
    public static function path(array $config): string
    {
        return '/v1.0/users/'.rawurlencode((string) ($config['userId'] ?? '')).'/onlineMeetings/getAllTranscripts(meetingOrganizerUserId=\''.rawurlencode((string) ($config['userId'] ?? '')).'\',startDateTime='.rawurlencode((string) ($config['startDateTime'] ?? '')).',endDateTime='.rawurlencode((string) ($config['endDateTime'] ?? '')).')';
    }
}
