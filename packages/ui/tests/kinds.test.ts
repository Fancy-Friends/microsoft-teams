/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ + triggers/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ + triggers/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- microsoft_teams
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import { MICROSOFT_TEAMS_KINDS } from "../src/index.js";

test("every kind carries the two connector fields, in the same order, with the same keys", () => {
  // Uniformity is the feature. An agent that has configured one connector has configured all of them.
  for (const kind of MICROSOFT_TEAMS_KINDS) {
    const keys = (kind.configSchema ?? []).map((field) => field.key);
    assert.equal(keys[0], "connection", `${kind.name} does not lead with the connection field`);
    assert.equal(keys[1], "mode", `${kind.name} does not follow with the mode field`);
    assert.equal(new Set(keys).size, keys.length, `${kind.name} has a duplicate config key`);
  }
});

test("every kind declares what it emits", () => {
  // An undeclared shape means an author types a path into the next node and hopes; a wrong path resolves to null at run time and the run stays green.
  for (const kind of MICROSOFT_TEAMS_KINDS) {
    assert.ok((kind.outputShape ?? []).length > 0, `${kind.name} declares no outputShape`);
  }
});

test("the registry names are exactly what the manifest says", () => {
  assert.deepEqual(MICROSOFT_TEAMS_KINDS.map((kind) => kind.name), [
    "@particle-academy/microsoft_teams_ai_insight_get",
    "@particle-academy/microsoft_teams_ai_insight_list",
    "@particle-academy/microsoft_teams_attendance_record_list",
    "@particle-academy/microsoft_teams_attendance_report_list",
    "@particle-academy/microsoft_teams_meeting_create_or_get",
    "@particle-academy/microsoft_teams_meeting_create",
    "@particle-academy/microsoft_teams_meeting_delete",
    "@particle-academy/microsoft_teams_meeting_find",
    "@particle-academy/microsoft_teams_meeting_get",
    "@particle-academy/microsoft_teams_meeting_update",
    "@particle-academy/microsoft_teams_recording_all_list",
    "@particle-academy/microsoft_teams_recording_get",
    "@particle-academy/microsoft_teams_recording_list",
    "@particle-academy/microsoft_teams_subscription_create",
    "@particle-academy/microsoft_teams_subscription_delete",
    "@particle-academy/microsoft_teams_subscription_renew",
    "@particle-academy/microsoft_teams_transcript_all_list",
    "@particle-academy/microsoft_teams_transcript_get",
    "@particle-academy/microsoft_teams_transcript_list",
    "@particle-academy/microsoft_teams_recording_created_trigger",
    "@particle-academy/microsoft_teams_transcript_created_trigger"
  ]);
});

test("a trigger takes no input port — it starts a run rather than continuing one", () => {
  assert.deepEqual(MICROSOFT_TEAMS_KINDS.find((k) => k.name.endsWith("_recording_created_trigger"))?.inputs, []);
  assert.deepEqual(MICROSOFT_TEAMS_KINDS.find((k) => k.name.endsWith("_transcript_created_trigger"))?.inputs, []);
});
