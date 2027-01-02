# Changelog — Microsoft Teams

All four packages — `@particle-academy/microsoft-teams-ui`, `@particle-academy/microsoft-teams-js`,
`particle-academy/microsoft-teams-php` and `fancy-microsoft-teams` — are released together
under one version. They are generated from one `provider/` definition, so a
change to it changes all four, and separate version lines would only record
which of the four somebody remembered to bump.

**Write entries HERE**, in the weaver envelope at `providers/microsoft-teams/CHANGELOG.md`,
then regenerate. This file is the one thing in a release that cannot be
derived — somebody has to write what changed — but writing it in the
provider repo would be a hand-edit that `.weaver.json` flags and the next
sync destroys.

## [0.3.1] — 2027-01-01

### Fixed

- **A mistyped mode no longer calls the live account.** The PHP and Node
  packages now require fancy-connector-core **0.18.1** or newer. Before it,
  PHP read a mode it did not recognise — `Fake`, `LIVE`, a typo for
  `sandbox` — as auto, which is LIVE once credentials are passed: `MICROSOFT_TEAMS_MODE=Fake`
  wrote to the real account. An unknown mode is now refused with
  `ConnectorModeException`, naming the value, before any request. An empty
  value still means auto, in all three runtimes (Node and Python used to
  refuse it). **If your app starts to refuse after upgrading, correct the
  mode setting: until now it was calling the live account.**

### Added

- **A plain PHP client for any PHP project:** `ParticleAcademy\MicrosoftTeams\MicrosoftTeamsClient` takes
  its mode and credentials as plain constructor values and has one method
  per operation — `(new MicrosoftTeamsClient(mode: 'fake'))->aiInsightGet([...])` — or `call('ai_insight_get', [...])` by name. It needs no framework; Laravel is suggested,
  never required.
- **A CI job that keeps it true:** the package is installed into an empty
  project with no dev dependencies, and fails if a `laravel/*` or
  `illuminate/*` package came along, if Illuminate is used outside
  `src/Laravel/`, or if a fake call through the plain client does not answer.
- **The README shows one call four ways** — plain PHP, the Laravel facade,
  Node, Python — and says what is true: each package stands alone, and
  fancy-flow is optional.

### Changed

- **The Laravel facade, `MicrosoftTeams::fake()` and the service provider now resolve
  `ParticleAcademy\MicrosoftTeams\MicrosoftTeamsClient`.** `ParticleAcademy\MicrosoftTeams\Laravel\MicrosoftTeamsClient` still works, as a
  deprecated subclass that takes the old settings array. **Consumer action:**
  an app that binds, replaces or mocks `Laravel\MicrosoftTeamsClient` in the container
  must switch to `ParticleAcademy\MicrosoftTeams\MicrosoftTeamsClient`, because the facade no longer resolves
  the old name.

## [0.3.0] — 2027-01-01

### Added

- **Meetings, attendance, recordings, transcripts and Copilot notes.** This
  fills the Teams gaps in the owner's 2027-01-01 order. Fourteen
  operations:
  - Meetings:
    - `meeting_update`: a JSON object of changes is the PATCH body.
    - `meeting_delete`.
    - `meeting_find`: by join link or join meeting ID.
    - `meeting_create_or_get`: keyed by your own external id, so a retry
      answers the same meeting.
  - Attendance: `attendance_report_list` and `attendance_record_list`.
  - Transcripts and recordings:
    - `transcript_get`, `recording_list` and `recording_get`.
    - `transcript_all_list` and `recording_all_list`: every transcript or
      recording one organiser's meetings produced in a window. This is how a
      host catches up after a notification gap. Application permission only.
  - Copilot notes: `ai_insight_list` and `ai_insight_get`. They need a
    Microsoft 365 Copilot licence for every user.
- **Two triggers, `transcript_created` and `recording_created`**, on
  Graph change notifications.
  - Supporting operations: `subscription_create`, `subscription_renew` and
    `subscription_delete`.
  - Subscriptions last up to three days. Graph requires a lifecycle URL for
    any subscription longer than an hour, so that URL is required here.
  - Deliveries are verified by the echoed `clientState`, a new optional
    credential. The host answers the `validationToken` challenge.
- **Scopes**: `OnlineMeetingRecording.Read.All` and
  `OnlineMeetingArtifact.Read.All`. `OnlineMeetingAiInsight.Read.All` is
  deliberately not requested by default, because it is useless without
  Copilot licences.
- **A setup step that says where transcripts come from.** Graph serves
  transcripts and recordings only for meetings backed by a calendar event.
  Meetings made with `meeting_create` or `meeting_create_or_get` never
  have any. Use `meeting_find` with the join link of a meeting scheduled in
  Outlook or Teams.

**Consumer action:** none for existing operations. To use the new ones,
re-consent with the two added scopes.

## [0.2.2] — 2026-11-08

### Changed

- **Setup steps use the `{{oauthRedirectUrl}}` token** (was
  `{host.oauthRedirectUrl}`): the closed set of five shared with
  fancy-connector-core 0.15.1.
  - The app-registration step says it yields `clientId` and `clientSecret`,
    and gives the redirect URI to copy.
  - The access-policy step says how you know it took effect.
  - SETUP.md is generated alongside the README.

## [0.2.1] — 2026-11-08

### Fixed

- **The Laravel config's environment variable names now split camelCase**,
  as documented. **Consumer action: none.** The old unsplit names are still
  read as a fallback, so an app that set them keeps working; the new names
  are preferred.

  | Preferred | Still read |
  |---|---|
  | `MICROSOFT_TEAMS_CLIENT_ID` | `MICROSOFT_TEAMS_CLIENTID` |
  | `MICROSOFT_TEAMS_CLIENT_SECRET` | `MICROSOFT_TEAMS_CLIENTSECRET` |
  | `MICROSOFT_TEAMS_ACCESS_TOKEN` | `MICROSOFT_TEAMS_ACCESSTOKEN` |
  | `MICROSOFT_TEAMS_REFRESH_TOKEN` | `MICROSOFT_TEAMS_REFRESHTOKEN` |

## [0.2.0] — 2026-11-08

### Added

- **Laravel integration, in this package** (`src/Laravel/`), auto-discovered
  through composer's `extra.laravel`. Laravel is SUGGESTED, never required:
  outside a Laravel app none of it loads.
  - a service provider that merges `config/microsoft-teams.php` under
    `connectors.microsoft-teams` (credentials from the environment, or per call for a
    multi-account app);
  - the `MicrosoftTeams` facade: `MicrosoftTeams::call('<operation>', [...])` runs any action;
  - `MicrosoftTeams::fake()`, answered from the connector's faker, with
    `assertSent` / `assertNotSent` / `assertNothingSent` / `assertSentCount`;
  - its own Pest test of all of it against a booted Laravel app.

### Changed

- **Tests: Pest `^5`**, and `laravel/framework` `^13` as a DEV-ONLY test
  dependency (the framework this package integrates with; nothing ships in
  `require`).

## [0.1.0] — 2026-09-16

### Added

- **`meeting_create`** — create a Teams meeting on behalf of a user and get its join link (`POST /users/{userId}/onlineMeetings`, application permission `OnlineMeetings.ReadWrite.All`).
- **`meeting_get`** — read a meeting's current details (`GET /users/{userId}/onlineMeetings/{meetingId}`).
- **`transcript_list`** — a finished meeting's transcripts (`GET /users/{userId}/onlineMeetings/{meetingId}/transcripts`, application permission `OnlineMeetingTranscript.Read.All`). Only `transcriptContentUrl` is published, a raw-VTT download reached directly — unlike Google Meet, Graph exposes no structured per-utterance JSON here, so no text-extraction action was built, the same "bytes never pass through the connector" call Resend already made.
- OAuth2 at `login.microsoftonline.com`, reusing microsoft-outlook's already-verified `refreshTokenRotates: false` reasoning and M365 Developer Program sandbox note. Every operation additionally requires a tenant administrator to grant this app an application access policy naming the target user — consent alone is not enough.

**This is the THIRD and LAST connector prerequisite for Tynn #9 (MOIC's
meeting bot), after Zoom and Google Meet.** The BOT RUNTIME — a service that
actually joins a call and streams live media — is the owner's architecture
decision, not this connector's; Graph's own path there is an
application-hosted media bot (a .NET/Azure service), not a REST connector.
What ships here: create a meeting, read it back, and find a finished
meeting's transcript.

Verified against Microsoft Learn's own reference pages
(`application-post-onlinemeetings`, `onlinemeeting-get`,
`onlinemeeting-list-transcripts`) on 2026-09-16.
