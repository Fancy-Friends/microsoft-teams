/**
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
 * Microsoft Teams's subscription trigger — the delivery contract.
 *
 * Kept beside the service descriptor rather than inside a node, because the
 * way a delivery is verified is a fact about MICROSOFT TEAMS. Two Microsoft
 * Teams triggers must not be able to disagree about how a delivery is
 * verified.
 *
 * A SUBSCRIPTION: Microsoft Teams stops delivering unless somebody renews it,
 * forever, and if nobody does the workflow stops firing with no error
 * anywhere. The lease below says where the expiry is read from and how early
 * to renew; the host runs ONE renewal scheduler for every expiring trigger.
 */

import { handshakeResponse, verifyDelivery, type ChallengeHandshake, type InboundDelivery, type LeaseDeclaration, type SharedTokenScheme, type TriggerDescriptor, type WebhookVerification } from "@particle-academy/fancy-connector-core";
import { microsoftTeamsFaker } from "../faker.js";

/** Where Microsoft Teams echoes the token it was given when the subscription was created. */
export const MICROSOFT_TEAMS_TRANSCRIPT_CREATED_TOKEN_SCHEME: SharedTokenScheme = { kind: "shared-token", in: "body", path: "value[].clientState" };

/**
 * Microsoft Teams's challenge before it delivers anything: a request carrying
 * `?validationToken=…` must be answered with that value as plain text, or the
 * subscription is never created.
 * `answerMicrosoftTeamsTranscriptCreatedHandshake` is the pure half; the
 * host's routing layer asks it before mounting the route.
 */
export const MICROSOFT_TEAMS_TRANSCRIPT_CREATED_HANDSHAKE: ChallengeHandshake = { kind: "echo-query", param: "validationToken" };

/**
 * The lease this subscription carries: where the provider's expiry sits in the
 * `subscription_create` response (`expirationDateTime`, rfc3339), how early
 * the host renews, and what it calls when the lease is due. The host builds
 * the value with the core's `leaseFromResponse` and runs one scheduler for
 * every expiring trigger.
 */
export const MICROSOFT_TEAMS_TRANSCRIPT_CREATED_LEASE: LeaseDeclaration = {
  expiresAtFrom: "expirationDateTime",
  expiresAtUnit: "rfc3339",
  renewBeforeSeconds: 3600,
  renewOperation: "subscription_renew",
};

/**
 * Which of this package's actions create, renew and stop the subscription.
 * `renew` is null where the provider cannot renew and the host calls create
 * again — after stopping the old one, and after re-listing, because
 * notifications during the gap are gone.
 */
export const MICROSOFT_TEAMS_TRANSCRIPT_CREATED_SUBSCRIPTION = { create: "subscription_create", renew: "subscription_renew", stop: "subscription_delete" } as const;

export const MICROSOFT_TEAMS_TRANSCRIPT_CREATED: TriggerDescriptor = {
  service: "microsoft_teams",
  operation: "transcript_created",
  delivery: "subscription",
  setup:
    "The host calls subscription_create with resource communications/onlineMeetings/getAllTranscripts (or the per-user form), its own URL for this trigger as both notification and lifecycle URL, an expiry of now plus this lifetime, and the connection's clientState. It answers Graph's validationToken challenge as plain text within 10 seconds, or the subscription is refused. It stores the id and expirationDateTime, and 3600 seconds before expiry calls subscription_renew; a 404 means it is gone, so it creates again and catches up with transcript_all_list from the last transcript it handled. Subscribe BEFORE meetings run: Graph only notifies for a transcript whose transcription started after the subscription existed. Every delivery is a batch: compare each item's clientState with the connection's, answer 202, then call transcript_get with the user, meeting and transcript ids from the item's resource. A tenant that switched Graph's transcript access off refuses the subscription with 403 GraphAccessToTranscriptsDisabled.",
  subscriptionTtl: 259200,
  lease: MICROSOFT_TEAMS_TRANSCRIPT_CREATED_LEASE,
  verification: {
    scheme: MICROSOFT_TEAMS_TRANSCRIPT_CREATED_TOKEN_SCHEME,
    handshake: MICROSOFT_TEAMS_TRANSCRIPT_CREATED_HANDSHAKE,
  },
  faker: microsoftTeamsFaker,
};

/**
 * Verify one inbound Microsoft Teams delivery.
 *
 * The host calls this BEFORE starting a run, with the body exactly as
 * received. Re-serialised JSON changes key order and whitespace, and produces
 * a mismatch that looks precisely like a wrong secret — hours of debugging the
 * wrong thing.
 *
 * The secret is the connection's `clientState`.
 */
export function verifyMicrosoftTeamsTranscriptCreatedDelivery(
  delivery: InboundDelivery,
  clientState: string | undefined,
  now?: number,
): Promise<WebhookVerification> {
  return verifyDelivery(MICROSOFT_TEAMS_TRANSCRIPT_CREATED, delivery, clientState, now);
}

/**
 * Answer Microsoft Teams's challenge — what to send back (200, text/plain, the
 * decoded `validationToken`), or undefined when the request is not a challenge
 * at all.
 */
export function answerMicrosoftTeamsTranscriptCreatedHandshake(
  query: Record<string, string | string[] | undefined>,
): ReturnType<typeof handshakeResponse> {
  return handshakeResponse(MICROSOFT_TEAMS_TRANSCRIPT_CREATED_HANDSHAKE, query);
}
