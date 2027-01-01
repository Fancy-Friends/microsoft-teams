<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\MicrosoftTeams\Actions\MeetingUpdate;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;

/*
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
 * Update meeting, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsMeetingUpdateExecutor` in
 * @particle-academy/microsoft-teams-js: the same request, built from the
 * node's config by the same `Actions\MeetingUpdate` a host would call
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
    name: '@particle-academy/microsoft_teams_meeting_update',
    aliases: [
        'microsoft_teams_meeting_update',
    ],
    category: 'io',
    label: 'Update meeting',
    description: 'Change a Teams meeting\'s subject, time or settings.',
    icon: '🎥',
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
    sideEffects: 'idempotent',
    outputShape: [
        [
            'path' => 'data.id',
            'type' => 'string',
            'description' => 'The meeting\'s id.',
        ],
        [
            'path' => 'data.joinWebUrl',
            'type' => 'string',
            'description' => 'The join link.',
        ],
        [
            'path' => 'data.subject',
            'type' => 'string',
            'description' => 'The meeting\'s subject.',
        ],
        [
            'path' => 'data.startDateTime',
            'type' => 'string',
            'description' => 'ISO 8601.',
        ],
        [
            'path' => 'data.endDateTime',
            'type' => 'string',
            'description' => 'ISO 8601.',
        ],
        [
            'path' => 'data.allowTranscription',
            'type' => 'boolean',
            'description' => 'Whether the meeting may be transcribed.',
        ],
        [
            'path' => 'data.recordAutomatically',
            'type' => 'boolean',
            'description' => 'Whether recording starts by itself.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class MeetingUpdateExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            MicrosoftTeams::descriptor(),
            MeetingUpdate::OPERATION,
            $config,
            [
                'method' => MeetingUpdate::METHOD,
                'path' => MeetingUpdate::path($config),
                'json' => MeetingUpdate::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'microsoft_teams meeting_update'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
