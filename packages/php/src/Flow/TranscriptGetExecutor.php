<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\MicrosoftTeams\Actions\TranscriptGet;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/transcript-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/transcript-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * Get transcript, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsTranscriptGetExecutor` in
 * @particle-academy/microsoft-teams-js: the same request, built from the
 * node's config by the same `Actions\TranscriptGet` a host would call
 * directly, and the same value on `out` — the client's `{data, mode,
 * connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Microsoft Teams. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/microsoft_teams_transcript_get',
    aliases: [
        'microsoft_teams_transcript_get',
    ],
    category: 'io',
    label: 'Get transcript',
    description: 'Read one transcript of a Teams meeting.',
    icon: '📝',
    inputs: [
        [
            'id' => 'in',
        ],
    ],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'data.id',
            'type' => 'string',
            'description' => 'The transcript id.',
        ],
        [
            'path' => 'data.meetingId',
            'type' => 'string',
            'description' => 'The meeting it belongs to.',
        ],
        [
            'path' => 'data.callId',
            'type' => 'string',
            'description' => 'Which run of the meeting it came from.',
        ],
        [
            'path' => 'data.createdDateTime',
            'type' => 'string',
            'description' => 'When it was created, ISO 8601.',
        ],
        [
            'path' => 'data.contentCorrelationId',
            'type' => 'string',
            'description' => 'The same value on a transcript and the recording of the same run -- how the two are paired.',
        ],
        [
            'path' => 'data.transcriptContentUrl',
            'type' => 'string',
            'description' => 'A Graph URL answering the WebVTT text with the same access token. This connector does not download it.',
        ],
        [
            'path' => 'data.meetingOrganizer.user.id',
            'type' => 'string',
            'description' => 'The organizer\'s user id.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class TranscriptGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            MicrosoftTeams::descriptor(),
            TranscriptGet::OPERATION,
            $config,
            [
                'method' => TranscriptGet::METHOD,
                'path' => TranscriptGet::path($config),
                'query' => TranscriptGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'microsoft_teams transcript_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
