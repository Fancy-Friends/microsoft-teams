<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\MicrosoftTeams\Actions\AttendanceReportList;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/attendance-report-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/attendance-report-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * List attendance reports, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsAttendanceReportListExecutor` in
 * @particle-academy/microsoft-teams-js: the same request, built from the
 * node's config by the same `Actions\AttendanceReportList` a host would call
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
    name: '@particle-academy/microsoft_teams_attendance_report_list',
    aliases: [
        'microsoft_teams_attendance_report_list',
    ],
    category: 'io',
    label: 'List attendance reports',
    description: 'List the attendance reports of a Teams meeting -- one per time it ran.',
    icon: '🧾',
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
            'description' => 'Up to the 50 most recent reports.',
        ],
        [
            'path' => 'data.value[].id',
            'type' => 'string',
            'description' => 'The report id, for attendance_record_list.',
        ],
        [
            'path' => 'data.value[].totalParticipantCount',
            'type' => 'number',
            'description' => 'How many people attended.',
        ],
        [
            'path' => 'data.value[].meetingStartDateTime',
            'type' => 'string',
            'description' => 'When that run of the meeting started, ISO 8601.',
        ],
        [
            'path' => 'data.value[].meetingEndDateTime',
            'type' => 'string',
            'description' => 'When it ended.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class AttendanceReportListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            MicrosoftTeams::descriptor(),
            AttendanceReportList::OPERATION,
            $config,
            [
                'method' => AttendanceReportList::METHOD,
                'path' => AttendanceReportList::path($config),
                'query' => AttendanceReportList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'microsoft_teams attendance_report_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
