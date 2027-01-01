/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/subscription-create.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/subscription-create.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Teams subscription — Subscribe to new Teams transcripts or recordings. The
 * host's subscription machinery calls this; it is not a node most workflows
 * need.
 *
 * https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0
 *
 * `unsafe-to-replay`.
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { microsoftTeamsMeta } from "../service.js";

export const MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_KIND = "@particle-academy/microsoft_teams_subscription_create";
export const MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_OPERATION = "subscription_create";

export const MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_META = microsoftTeamsMeta("action", "subscribe to transcripts or recordings", "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_OUTPUT: OutputField[] = [
  {
    "path": "data.id",
    "type": "string",
    "description": "The subscription id. subscription_renew and subscription_delete need it."
  },
  {
    "path": "data.resource",
    "type": "string",
    "description": "What is watched."
  },
  {
    "path": "data.expirationDateTime",
    "type": "string",
    "description": "When it expires, ISO 8601 UTC with a seven-digit fraction. The trigger's lease is built from this."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const microsoftTeamsSubscriptionCreateKind: NodeKindDefinition = defineConnectorKind(MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_META, {
  name: MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_KIND,
  aliases: ["microsoft_teams_subscription_create"],
  label: "Teams subscription",
  description: "Subscribe to new Teams transcripts or recordings. The host's subscription machinery calls this; it is not a node most workflows need.",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "unsafe-to-replay",
  outputShape: MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_OUTPUT,
  configSchema: [
    {
      "type": "select",
      "key": "resource",
      "label": "Resource",
      "required": true,
      "default": "communications/onlineMeetings/getAllTranscripts",
      "description": "What to watch. The tenant-wide resources need application permissions; the per-user one also takes delegated.",
      "options": [
        {
          "value": "communications/onlineMeetings/getAllTranscripts",
          "label": "every transcript in the tenant"
        },
        {
          "value": "communications/onlineMeetings/getAllRecordings",
          "label": "every recording in the tenant"
        },
        {
          "value": "users/{userId}/onlineMeetings/getAllTranscripts",
          "label": "one user's transcripts (replace {userId})"
        }
      ]
    },
    {
      "type": "text",
      "key": "notificationUrl",
      "label": "Notification URL",
      "required": true,
      "description": "The HTTPS URL the host mounts for the trigger. Graph validates it with a validationToken challenge before creating the subscription."
    },
    {
      "type": "text",
      "key": "lifecycleNotificationUrl",
      "label": "Lifecycle notification URL",
      "required": true,
      "description": "Where Graph sends reauthorizationRequired, subscriptionRemoved and missed. REQUIRED: Graph refuses a subscription longer than an hour without one. May be the notification URL itself."
    },
    {
      "type": "text",
      "key": "expirationDateTime",
      "label": "Expires at",
      "required": true,
      "description": "ISO 8601 UTC. The host computes now + the trigger's lifetime; Graph caps these resources at 4320 minutes (three days)."
    },
    {
      "type": "text",
      "key": "clientState",
      "label": "Client state",
      "required": true,
      "description": "The connection's clientState. The host fills this from the connection -- never type a value here. Graph echoes it in every notification, and that echo is what verifies a delivery. At most 128 characters."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(MICROSOFT_TEAMS_SUBSCRIPTION_CREATE_META, config as Record<string, unknown>, "subscribe to transcripts or recordings"),
});
