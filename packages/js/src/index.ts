/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

/**
 * Microsoft Teams for Node.
 *
 * The service descriptor, its faker, its delivery contract, and one function
 * per operation — plain HTTP, no vendor SDK.
 *
 * The fancy-flow executors and runnable node kinds live behind the `./flow`
 * subpath, so a host with no workflow engine pays nothing for them.
 */

export * from "./service.js";
export * from "./faker.js";
export * from "./actions/ai-insight-get.js";
export * from "./actions/ai-insight-list.js";
export * from "./actions/attendance-record-list.js";
export * from "./actions/attendance-report-list.js";
export * from "./actions/meeting-create-or-get.js";
export * from "./actions/meeting-create.js";
export * from "./actions/meeting-delete.js";
export * from "./actions/meeting-find.js";
export * from "./actions/meeting-get.js";
export * from "./actions/meeting-update.js";
export * from "./actions/recording-all-list.js";
export * from "./actions/recording-get.js";
export * from "./actions/recording-list.js";
export * from "./actions/subscription-create.js";
export * from "./actions/subscription-delete.js";
export * from "./actions/subscription-renew.js";
export * from "./actions/transcript-all-list.js";
export * from "./actions/transcript-get.js";
export * from "./actions/transcript-list.js";
export * from "./triggers/recording-created.js";
export * from "./triggers/transcript-created.js";
