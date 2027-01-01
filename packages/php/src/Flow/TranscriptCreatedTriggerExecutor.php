<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use ParticleAcademy\Connectors\ConnectionHost;
use ParticleAcademy\Connectors\TriggerEvent;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;
use ParticleAcademy\MicrosoftTeams\Triggers\TranscriptCreated;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/triggers/transcript-created.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/triggers/transcript-created.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * Teams transcript ready, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsTranscriptCreatedTriggerExecutor` in
 * @particle-academy/microsoft-teams-js. A webhook trigger never calls
 * Microsoft Teams: it republishes, on `out`, the delivery the HOST received
 * and verified at its own route. With nothing delivered, fake mode publishes
 * the faker's sample event, so a flow can be designed before the endpoint
 * exists; any other mode refuses, and says how to deliver one.
 */
#[FlowNode(
    name: '@particle-academy/microsoft_teams_transcript_created_trigger',
    aliases: [
        'microsoft_teams_transcript_created_trigger',
    ],
    category: 'trigger',
    label: 'Teams transcript ready',
    description: 'Start a run when a Teams meeting\'s transcript is ready.',
    icon: '📝',
    inputs: [],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'value',
            'type' => 'array',
            'description' => 'The notifications in this delivery -- a batch.',
        ],
        [
            'path' => 'value[].subscriptionId',
            'type' => 'string',
            'description' => 'Which subscription this item belongs to.',
        ],
        [
            'path' => 'value[].changeType',
            'type' => 'string',
            'description' => 'created.',
        ],
        [
            'path' => 'value[].resource',
            'type' => 'string',
            'description' => 'The transcript\'s path: users(\'{userId}\')/onlineMeetings(\'{meetingId}\')/transcripts(\'{id}\').',
        ],
        [
            'path' => 'value[].resourceData.id',
            'type' => 'string',
            'description' => 'The transcript id. transcript_get reads the rest.',
        ],
        [
            'path' => 'value[].tenantId',
            'type' => 'string',
            'description' => 'The tenant it happened in.',
        ],
        [
            'path' => 'value[].lifecycleEvent',
            'type' => 'string',
            'description' => 'Only on a LIFECYCLE notification: subscriptionRemoved, missed or reauthorizationRequired.',
        ],
    ],
)]
final class TranscriptCreatedTriggerExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectionHost $host = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();
        $service = MicrosoftTeams::descriptor();

        $connection = ($this->host ?? new ConnectionHost)->resolve(
            $service->service,
            TranscriptCreated::OPERATION,
            $config,
            $service->sandbox,
            $service->requires,
            $service->baseUrls,
        );

        $event = TriggerEvent::resolve(
            $service->service,
            TranscriptCreated::OPERATION,
            TranscriptCreated::DELIVERY,
            TranscriptCreated::SETUP,
            $service->faker,
            $connection,
            $ctx->input('in'),
            $config,
        );

        return Port::only('out', $event);
    }
}
