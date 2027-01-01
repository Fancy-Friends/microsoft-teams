# Setting up Microsoft Teams

Generated from `provider/manifest.json`; do not edit. Each step cites the provider page it
came from. Words in **bold** are values from YOUR app, filled in where a host shows these steps.

## 1. Register an app and add the OAuth redirect URL

In the Microsoft Entra admin center, App registrations, register (or reuse) an app and add **your host's OAuth redirect URL** under Authentication as a Web redirect URI. Record the Application (client) ID and create a client secret.

**Copy:**

- Redirect URI (Web): **your host's OAuth redirect URL**

**Yields:** `clientId`, `clientSecret`

Source: [learn.microsoft.com](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app)

## 2. Grant the app an application access policy naming the target user

OAuth consent alone does not authorize meeting_create, meeting_get or transcript_list -- Microsoft Graph refuses every call with "No application access policy found for this app" until a tenant administrator runs New-CsApplicationAccessPolicy (with this app's client ID) and Grant-CsApplicationAccessPolicy naming the userId these operations will act on. Changes take up to 30 minutes to reach the Graph REST API.

**Done when:** meeting_get answers instead of Graph refusing with "No application access policy found for this app" (allow up to 30 minutes after granting the policy).

Source: [learn.microsoft.com](https://learn.microsoft.com/en-us/graph/cloud-communication-online-meeting-application-access-policy)

## 3. Schedule meetings that should be transcribed or recorded as calendar events

Microsoft Graph serves transcripts and recordings ONLY for meetings backed by a calendar event -- one scheduled in Outlook or Teams, or created with Graph's Create event. A meeting made with meeting_create or meeting_create_or_get has no calendar event, and transcript_list and recording_list find nothing for it. Use meeting_find with the join link to turn a scheduled meeting into an id. A tenant can also switch Graph's transcript access off (403 GraphAccessToTranscriptsDisabled); only its administrator can switch it back.

**Done when:** transcript_list finds a transcript for a meeting that was scheduled in Outlook or Teams and transcribed.

Source: [learn.microsoft.com](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-list-transcripts?view=graph-rest-1.0)

## 4. Give each connection a client state, and serve **your host's webhook URL for this connector** over HTTPS

transcript_created and recording_created subscribe with **your host's webhook URL for this connector** as both the notification and the lifecycle URL; Graph refuses one longer than an hour without a lifecycle URL. Before it creates the subscription Graph POSTs ?validationToken=... there and wants the token back as text/plain within 10 seconds. Generate a random clientState per connection (at most 128 characters): Graph echoes it in every notification and it is the only thing that verifies one. Subscribe BEFORE meetings run -- a transcript is announced only if the subscription existed when transcription started.

**Copy:**

- Notification and lifecycle URL: **your host's webhook URL for this connector**

**Yields:** `clientState`

**Done when:** subscription_create answers with an id and an expirationDateTime instead of refusing the notification URL.

Source: [learn.microsoft.com](https://learn.microsoft.com/en-us/graph/teams-changenotifications-callrecording-and-calltranscript)
