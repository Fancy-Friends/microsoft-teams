<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\MicrosoftTeams\Actions\AiInsightList;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ai-insight-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ai-insight-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * List meeting insights, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsAiInsightListExecutor` in
 * @particle-academy/microsoft-teams-js: the same request, built from the
 * node's config by the same `Actions\AiInsightList` a host would call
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
    name: '@particle-academy/microsoft_teams_ai_insight_list',
    aliases: [
        'microsoft_teams_ai_insight_list',
    ],
    category: 'io',
    label: 'List meeting insights',
    description: 'List the Copilot meeting summaries of a Teams meeting (needs Microsoft 365 Copilot).',
    icon: '✨',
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
            'path' => 'data.value',
            'type' => 'array',
            'description' => 'One insight per run of the meeting.',
        ],
        [
            'path' => 'data.value[].id',
            'type' => 'string',
            'description' => 'The insight id, for ai_insight_get.',
        ],
        [
            'path' => 'data.value[].callId',
            'type' => 'string',
            'description' => 'Which run it summarises.',
        ],
        [
            'path' => 'data.value[].contentCorrelationId',
            'type' => 'string',
            'description' => 'Pairs it with that run\'s transcript and recording.',
        ],
        [
            'path' => 'data.value[].createdDateTime',
            'type' => 'string',
            'description' => 'ISO 8601.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class AiInsightListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            MicrosoftTeams::descriptor(),
            AiInsightList::OPERATION,
            $config,
            [
                'method' => AiInsightList::METHOD,
                'path' => AiInsightList::path($config),
                'query' => AiInsightList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'microsoft_teams ai_insight_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
