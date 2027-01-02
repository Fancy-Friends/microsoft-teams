# Microsoft Teams

[![Fancified](art/fancified.svg)](https://particle.academy)

Microsoft Teams as **four imported, versioned packages**, one per runtime: PHP (plain,
with a Laravel facade when Laravel is there), Node, Python, and a `ui` package for
[fancy-flow][flow]. Each works standalone, in any project; fancy-flow is optional.
Not vendored source: a copy cannot be upgraded, and third-party APIs change.

[flow]: https://github.com/Particle-Academy/fancy-flow

| Runtime | Package | Install |
|---|---|---|
| PHP 8.4+, any project (Laravel facade included) | `particle-academy/microsoft-teams-php` | `composer require particle-academy/microsoft-teams-php` |
| Node | `@particle-academy/microsoft-teams-js` | `npm install @particle-academy/microsoft-teams-js` |
| Python 3.11+ | `fancy-microsoft-teams` | `pip install fancy-microsoft-teams` |
| fancy-flow authoring surface | `@particle-academy/microsoft-teams-ui` | `npm install @particle-academy/microsoft-teams-ui` |

The `ui` package is the fancy-flow editor surface and is React on every host — a
PHP or Python project using fancy-flow installs it *and* its own runtime package,
and never the `js` one. Without fancy-flow you do not need it.

## Use it

Each package stands on its own. None of them needs a framework, and [fancy-flow][flow]
is optional: it is what the `ui` package plugs into, not something the runtime
packages depend on. Every example below runs in `fake` mode, so it works on a fresh
install before you have an account; drop the mode (or set it to `live`) and pass
credentials to reach Microsoft Teams.

### PHP — any project

```php
use ParticleAcademy\MicrosoftTeams\MicrosoftTeamsClient;

$client = new MicrosoftTeamsClient(mode: 'fake');

$result = $client->aiInsightGet([
    'userId' => 'your-user-id',
    'meetingId' => 'your-meeting-id',
    'aiInsightId' => 'your-ai-insight-id',
]);

$result->data; // the payload
```

One method per operation, or `$client->call('ai_insight_get', [...])` by name. A real
call takes `new MicrosoftTeamsClient(mode: 'live', credentials: [...])`. Composer installs no
Laravel package for this.

### PHP — with Laravel

The service provider and the facade are discovered automatically; nothing else changes.

```php
use ParticleAcademy\MicrosoftTeams\Laravel\MicrosoftTeams;

$result = MicrosoftTeams::aiInsightGet([
    'userId' => 'your-user-id',
    'meetingId' => 'your-meeting-id',
    'aiInsightId' => 'your-ai-insight-id',
]);
```

Credentials and the mode are read from `config('connectors.microsoft-teams')`, filled from the
environment (`MICROSOFT_TEAMS_MODE` and the credential variables);
`php artisan vendor:publish --tag=microsoft-teams-config` copies the file to
`config/connectors/microsoft-teams.php`. In a test, `MicrosoftTeams::fake()`
answers every call from the faker and records it for `assertSent`.

### Node

```ts
import { microsoftTeamsAiInsightGet } from "@particle-academy/microsoft-teams-js";

const result = await microsoftTeamsAiInsightGet({ config: {
  "userId": "your-user-id",
  "meetingId": "your-meeting-id",
  "aiInsightId": "your-ai-insight-id"
}, mode: "fake" });
```

### Python

```python
from fancy_microsoft_teams import ai_insight_get

result = ai_insight_get({
    "userId": "your-user-id",
    "meetingId": "your-meeting-id",
    "aiInsightId": "your-ai-insight-id",
}, mode="fake")
```

## What it costs you

One dependency: `@particle-academy/fancy-connector-core` (or
`particle-academy/fancy-connector-core` on Composer), which the `js` and `php`
packages pull in themselves. The Python package has **zero** runtime
dependencies.

**No Microsoft Teams SDK.** Plain HTTP, deliberately: a vendor SDK is third-party code
subject to the kit's full approval bar, and one per provider is hundreds of
dependencies nobody is tracking.

## Setting it up

Everything below is generated from `provider/manifest.json`, so it cannot disagree with what the packages do.

### On Microsoft Teams's side

1. **Register an app and add the OAuth redirect URL** — In the Microsoft Entra admin center, App registrations, register (or reuse) an app and add **your host's OAuth redirect URL** under Authentication as a Web redirect URI. Record the Application (client) ID and create a client secret. ([learn.microsoft.com](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app))
2. **Grant the app an application access policy naming the target user** — OAuth consent alone does not authorize meeting_create, meeting_get or transcript_list -- Microsoft Graph refuses every call with "No application access policy found for this app" until a tenant administrator runs New-CsApplicationAccessPolicy (with this app's client ID) and Grant-CsApplicationAccessPolicy naming the userId these operations will act on. Changes take up to 30 minutes to reach the Graph REST API. ([learn.microsoft.com](https://learn.microsoft.com/en-us/graph/cloud-communication-online-meeting-application-access-policy))
3. **Schedule meetings that should be transcribed or recorded as calendar events** — Microsoft Graph serves transcripts and recordings ONLY for meetings backed by a calendar event -- one scheduled in Outlook or Teams, or created with Graph's Create event. A meeting made with meeting_create or meeting_create_or_get has no calendar event, and transcript_list and recording_list find nothing for it. Use meeting_find with the join link to turn a scheduled meeting into an id. A tenant can also switch Graph's transcript access off (403 GraphAccessToTranscriptsDisabled); only its administrator can switch it back. ([learn.microsoft.com](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-transcripts?view=graph-rest-1.0))
4. **Give each connection a client state, and serve **your host's webhook URL for this connector** over HTTPS** — transcript_created and recording_created subscribe with **your host's webhook URL for this connector** as both the notification and the lifecycle URL; Graph refuses one longer than an hour without a lifecycle URL. Before it creates the subscription Graph POSTs ?validationToken=... there and wants the token back as text/plain within 10 seconds. Generate a random clientState per connection (at most 128 characters): Graph echoes it in every notification and it is the only thing that verifies one. Subscribe BEFORE meetings run -- a transcript is announced only if the subscription existed when transcription started. ([learn.microsoft.com](https://learn.microsoft.com/en-us/graph/teams-changenotifications-callrecording-and-calltranscript))

Every step in full — who does it, what to paste, which credentials it yields, and how you know it worked — is in [SETUP.md](SETUP.md).

### Credentials

A Microsoft Teams connection holds 5 values.

**Two kinds of value, and mixing them up matters.** A `provider` credential is ONE value for the whole installation — an OAuth app's client secret serves every connected account. An `account` credential is one per connected account. A host that stores the second where it stores the first lets one account's credentials reach another's.

| Field | Scope | Secret | Where it comes from |
|---|---|---|---|
| **Application (client) ID** | per installation | not secret | From the Microsoft Entra admin center -> App registrations. ONE value for the whole installation, not per connected account. |
| **Client secret** | per installation | **secret** | A client secret of the same app registration. One value for the whole installation; Entra expires them, so record the expiry. |
| **Access token** | per connected account | **secret** | Per connected Microsoft account, and it expires after about ONE HOUR. The host refreshes it with the refresh token. |
| **Refresh token** *(optional)* | per connected account | **secret** | Per connected Microsoft account; issued only when the consent request includes offline_access. Every refresh answers with a NEW one -- persist it. |
| **Client state** *(optional)* | per connected account | **secret** | A secret the host chooses per connection and sends as clientState on every subscription. Graph echoes it inside every notification, and that echo is the ONLY thing that authenticates a delivery -- Graph does not sign them. At most 128 characters. Needed only for the transcript_created and recording_created triggers. |

### Authorising

Microsoft Teams uses OAuth2 (authorization_code). The package DECLARES the exchange; the HOST performs it — a consent screen needs a browser, a redirect URI and somewhere to persist the result, and all three belong to the host.

- **Authorize URL** — https://login.microsoftonline.com/common/oauth2/v2.0/authorize
- **Token URL** — https://login.microsoftonline.com/common/oauth2/v2.0/token
- **Scopes** — `OnlineMeetings.ReadWrite.All`, `OnlineMeetingTranscript.Read.All`, `OnlineMeetingRecording.Read.All`, `OnlineMeetingArtifact.Read.All`, `offline_access`
- **Access token lifetime** — 3600 seconds (1 hours). A host that never refreshes works all afternoon and is broken by morning.

The refresh tokens do **not** rotate: the same one is reusable, so a refresh may safely be retried and may run concurrently. Stated rather than assumed, because the opposite — a provider that spends the token and revokes the grant on a replay — looks identical until it happens.

### The estate

Microsoft Teams has a test estate on the same host, reached with credentials from a SEPARATE test account you register. Selecting sandbox mode uses those credentials.

> Microsoft's test estate is a Microsoft 365 Developer Program sandbox: a separate E5 tenant with its own users and its own OAuth consent, on the SAME host -- the same fact microsoft-outlook already verified for Graph generally. Eligibility is limited (Visual Studio Professional/Enterprise, ISV Success / MAICPP partners, or Premier/Unified Support) and the tenant expires after 90 days of no development activity. Without one, every call reaches a real tenant.

## What it can do

### Actions

#### `ai_insight_get` — Get meeting insight

Read the Copilot notes and action items of a Teams meeting (needs Microsoft 365 Copilot).

`GET /v1.0/copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights/{aiInsightId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |
| `aiInsightId` | yes | From ai_insight_list's data.value[].id. |

#### `ai_insight_list` — List meeting insights

List the Copilot meeting summaries of a Teams meeting (needs Microsoft 365 Copilot).

`GET /v1.0/copilot/users/{userId}/onlineMeetings/{meetingId}/aiInsights` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |

#### `attendance_record_list` — List attendance

List who attended one run of a Teams meeting, and for how long.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/attendanceReports/{reportId}/attendanceRecords` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |
| `reportId` | yes | From attendance_report_list's data.value[].id. |

#### `attendance_report_list` — List attendance reports

List the attendance reports of a Teams meeting -- one per time it ran.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/attendanceReports` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |

#### `meeting_create_or_get` — Create or get meeting

Create a Teams meeting for your own external id, or get the one already made for it.

`POST /v1.0/users/{userId}/onlineMeetings/createOrGet` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `externalId` | yes | Your own id for this meeting -- a booking or ticket id. The same one always answers the same meeting for this user. |
| `subject` | no | The meeting's title. |
| `startDateTime` | no | ISO 8601 with an offset. Empty starts it now. |
| `endDateTime` | no | ISO 8601 with an offset. Empty ends it an hour after the start. An end without a start is refused. |

#### `meeting_create` — Create meeting

Create a Teams meeting on behalf of a user and get its join link.

`POST /v1.0/users/{userId}/onlineMeetings` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The Microsoft Entra object id of the user the meeting is created on behalf of -- the one named in the application access policy a tenant admin granted this app. |
| `subject` | no | Subject |
| `startDateTime` | yes | ISO 8601 with an offset or Z, e.g. 2026-09-22T14:00:00Z. |
| `endDateTime` | yes | ISO 8601 with an offset or Z. |
| `passcodeRequired` | no | Passcodes are auto-generated by Teams; a custom one is not supported. Leave off for no passcode. |

#### `meeting_delete` — Delete meeting

Delete a Teams meeting.

`DELETE /v1.0/users/{userId}/onlineMeetings/{meetingId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |

#### `meeting_find` — Find meeting

Find a Teams meeting by its join link or its join meeting ID.

`GET /v1.0/users/{userId}/onlineMeetings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The Entra object id of the organizer, or of an attendee. |
| `filter` | yes | One of Graph's two supported filters: JoinWebUrl eq '<join link>' or joinMeetingIdSettings/joinMeetingId eq '<meeting ID>'. A quote inside the value is written twice (''). |

#### `meeting_get` — Get meeting

Read a Teams meeting's current details.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | From meeting_create's data.id. |

#### `meeting_update` — Update meeting

Change a Teams meeting's subject, time or settings.

`PATCH /v1.0/users/{userId}/onlineMeetings/{meetingId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |
| `changes` | yes | The properties to change, as one JSON object -- e.g. {"subject": "Q1 review", "recordAutomatically": true}. Send startDateTime AND endDateTime together, and a whole participants.attendees list or none. |

#### `recording_all_list` — List all recordings

List every recording of the meetings one user organised, in a time window.

`GET /v1.0/users/{userId}/onlineMeetings/getAllRecordings(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The organizer's Microsoft Entra object id. It is both the path's user and the function's meetingOrganizerUserId. |
| `startDateTime` | yes | Only recordings created at or after this instant, ISO 8601 UTC (e.g. 2026-09-01T00:00:00Z). |
| `endDateTime` | yes | Only recordings created before this instant, ISO 8601 UTC. |
| `top` | no | How many recordings per page. Graph pages with @odata.nextLink; pass its skiptoken back as Page token. |
| `skipToken` | no | The $skiptoken from the previous page's @odata.nextLink. Empty for the first page. |

#### `recording_get` — Get recording

Read one recording of a Teams meeting.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/recordings/{recordingId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |
| `recordingId` | yes | From recording_list, or from a recording_created notification's resourceData.id. |

#### `recording_list` — List recordings

List a finished Teams meeting's recordings and their download URLs.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/recordings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |

#### `subscription_create` — Teams subscription

Subscribe to new Teams transcripts or recordings. The host's subscription machinery calls this; it is not a node most workflows need.

`POST /v1.0/subscriptions` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `resource` | yes | What to watch. The tenant-wide resources need application permissions; the per-user one also takes delegated. |
| `notificationUrl` | yes | The HTTPS URL the host mounts for the trigger. Graph validates it with a validationToken challenge before creating the subscription. |
| `lifecycleNotificationUrl` | yes | Where Graph sends reauthorizationRequired, subscriptionRemoved and missed. REQUIRED: Graph refuses a subscription longer than an hour without one. May be the notification URL itself. |
| `expirationDateTime` | yes | ISO 8601 UTC. The host computes now + the trigger's lifetime; Graph caps these resources at 4320 minutes (three days). |
| `clientState` | yes | The connection's clientState. The host fills this from the connection -- never type a value here. Graph echoes it in every notification, and that echo is what verifies a delivery. At most 128 characters. |

#### `subscription_delete` — Teams subscription removal

Delete a transcript or recording subscription. The host's subscription machinery calls this when a trigger is removed.

`DELETE /v1.0/subscriptions/{id}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `id` | yes | The id subscription_create answered with. |

#### `subscription_renew` — Teams subscription renewal

Extend a transcript or recording subscription before it expires. The host's subscription machinery calls this.

`PATCH /v1.0/subscriptions/{id}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `id` | yes | The id subscription_create answered with. |
| `expirationDateTime` | yes | The new expiry, ISO 8601 UTC, at most 4320 minutes away. |

#### `transcript_all_list` — List all transcripts

List every transcript of the meetings one user organised, in a time window.

`GET /v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The organizer's Microsoft Entra object id. It is both the path's user and the function's meetingOrganizerUserId. |
| `startDateTime` | yes | Only transcripts created at or after this instant, ISO 8601 UTC (e.g. 2026-09-01T00:00:00Z). |
| `endDateTime` | yes | Only transcripts created before this instant, ISO 8601 UTC. |
| `top` | no | How many transcripts per page. Graph pages with @odata.nextLink; pass its skiptoken back as Page token. |
| `skipToken` | no | The $skiptoken from the previous page's @odata.nextLink. Empty for the first page. |

#### `transcript_get` — Get transcript

Read one transcript of a Teams meeting.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/transcripts/{transcriptId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | The onlineMeeting id -- meeting_get's or meeting_find's data.id. |
| `transcriptId` | yes | From transcript_list, or from a transcript_created notification's resourceData.id. |

#### `transcript_list` — List transcripts

List a finished meeting's transcripts and their download URLs.

`GET /v1.0/users/{userId}/onlineMeetings/{meetingId}/transcripts` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `userId` | yes | The meeting organizer's Microsoft Entra object id. |
| `meetingId` | yes | From meeting_create's data.id. |

### Triggers

#### `recording_created` — Teams recording ready

Start a run when a Teams meeting's recording is ready.

A SUBSCRIPTION: Microsoft Teams delivers to your endpoint only while a subscription it issued is alive, at most 72 hours at a time. Its expiry is read from the `subscription_create` response (`expirationDateTime`); 3600 seconds before it, the host renews it (`subscription_renew`). A lease that lapses is re-listed AND re-subscribed, because notifications during the gap are gone. Every delivery: the token Microsoft Teams echoes back is compared with the connection's `clientState` before anything runs. Microsoft Teams sends a `validationToken` challenge before it delivers anything, and the endpoint must echo it as plain text.

**You have to set this up with the provider first:**

The host calls subscription_create with resource communications/onlineMeetings/getAllRecordings (or the per-user form), its own URL for this trigger as both notification and lifecycle URL, an expiry of now plus this lifetime, and the connection's clientState. It answers Graph's validationToken challenge as plain text within 10 seconds, or the subscription is refused. It stores the id and expirationDateTime, and 3600 seconds before expiry calls subscription_renew; a 404 means it is gone, so it creates again and catches up with recording_all_list from the last recording it handled. Subscribe BEFORE meetings run: Graph only notifies for a transcript whose transcription started after the subscription existed. Every delivery is a batch: compare each item's clientState with the connection's, answer 202, then call recording_get with the user, meeting and recording ids from the item's resource.

#### `transcript_created` — Teams transcript ready

Start a run when a Teams meeting's transcript is ready.

A SUBSCRIPTION: Microsoft Teams delivers to your endpoint only while a subscription it issued is alive, at most 72 hours at a time. Its expiry is read from the `subscription_create` response (`expirationDateTime`); 3600 seconds before it, the host renews it (`subscription_renew`). A lease that lapses is re-listed AND re-subscribed, because notifications during the gap are gone. Every delivery: the token Microsoft Teams echoes back is compared with the connection's `clientState` before anything runs. Microsoft Teams sends a `validationToken` challenge before it delivers anything, and the endpoint must echo it as plain text.

**You have to set this up with the provider first:**

The host calls subscription_create with resource communications/onlineMeetings/getAllTranscripts (or the per-user form), its own URL for this trigger as both notification and lifecycle URL, an expiry of now plus this lifetime, and the connection's clientState. It answers Graph's validationToken challenge as plain text within 10 seconds, or the subscription is refused. It stores the id and expirationDateTime, and 3600 seconds before expiry calls subscription_renew; a 404 means it is gone, so it creates again and catches up with transcript_all_list from the last transcript it handled. Subscribe BEFORE meetings run: Graph only notifies for a transcript whose transcription started after the subscription existed. Every delivery is a batch: compare each item's clientState with the connection's, answer 202, then call transcript_get with the user, meeting and transcript ids from the item's resource. A tenant that switched Graph's transcript access off refuses the subscription with 403 GraphAccessToTranscriptsDisabled.

## Run it before you have credentials

Every operation ships a **faker**, whether or not Microsoft Teams has a sandbox. Set a
node's mode to `fake` and it returns the shape Microsoft Teams actually publishes — the
same field names, deterministically — so you can wire the downstream nodes before
touching an account, a key, or a network.

## This repository is generated

`provider/` is the source. Everything under `packages/` is emitted from it and
**must not be hand-edited** — CI regenerates and diffs on every push, and the
next protocol sync destroys anything it finds. See [`AGENTS.md`](AGENTS.md).

## Two namespaces, which do not match on purpose

The repo is `github.com/Fancy-Friends/microsoft-teams`; the packages publish under
`particle-academy`. Nothing derives one from the other — the names come from
weaver's `friends.json` and nowhere else.

## Licence

MIT.
