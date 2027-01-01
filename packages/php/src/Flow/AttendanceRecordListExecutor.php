<?php

declare(strict_types=1);

namespace ParticleAcademy\MicrosoftTeams\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\MicrosoftTeams\Actions\AttendanceRecordList;
use ParticleAcademy\MicrosoftTeams\MicrosoftTeams;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/attendance-record-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/attendance-record-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */
/**
 * List attendance, run on a fancy-flow-php host.
 *
 * The PHP twin of `microsoftTeamsAttendanceRecordListExecutor` in
 * @particle-academy/microsoft-teams-js: the same request, built from the
 * node's config by the same `Actions\AttendanceRecordList` a host would call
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
    name: '@particle-academy/microsoft_teams_attendance_record_list',
    aliases: [
        'microsoft_teams_attendance_record_list',
    ],
    category: 'io',
    label: 'List attendance',
    description: 'List who attended one run of a Teams meeting, and for how long.',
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
            'description' => 'One record per attendee.',
        ],
        [
            'path' => 'data.value[].emailAddress',
            'type' => 'string',
            'description' => 'The attendee\'s email, when Teams knows it.',
        ],
        [
            'path' => 'data.value[].role',
            'type' => 'string',
            'description' => 'Organizer, Presenter or Attendee.',
        ],
        [
            'path' => 'data.value[].totalAttendanceInSeconds',
            'type' => 'number',
            'description' => 'Time in the meeting, summed over every interval.',
        ],
        [
            'path' => 'data.value[].identity.displayName',
            'type' => 'string',
            'description' => 'The attendee\'s display name.',
        ],
        [
            'path' => 'data.value[].attendanceIntervals',
            'type' => 'array',
            'description' => 'Each join and leave: joinDateTime, leaveDateTime, durationInSeconds.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class AttendanceRecordListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            MicrosoftTeams::descriptor(),
            AttendanceRecordList::OPERATION,
            $config,
            [
                'method' => AttendanceRecordList::METHOD,
                'path' => AttendanceRecordList::path($config),
                'query' => AttendanceRecordList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'microsoft_teams attendance_record_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
