# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/transcript-all-list.json by weaver's
# generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/transcript-all-list.json (or weaver's template/) and
# regenerate:
#
# npm run provider -- microsoft_teams

"""List every transcript of the meetings one user organised, in a time window.

GET
/v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{userId}',startDateTime={startDateTime},endDateTime={endDateTime})
—
https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getalltranscripts?view=graph-rest-1.0

This describes the request. `call` resolves the connection, picks the
estate, and either calls Microsoft Teams or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "transcript_all_list"
METHOD = "GET"
PATH = (
    "/v1.0/users/{userId}/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='{userId}',"
    "startDateTime={startDateTime},endDateTime={endDateTime})"
)
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("userId") is None or config.get("userId") == "":
        raise ConnectorConfigError(
            "transcript_all_list: \"userId\" is required (User ID)."
        )

    if config.get("startDateTime") is None or config.get("startDateTime") == "":
        raise ConnectorConfigError(
            "transcript_all_list: \"startDateTime\" is required (From)."
        )

    if config.get("endDateTime") is None or config.get("endDateTime") == "":
        raise ConnectorConfigError(
            "transcript_all_list: \"endDateTime\" is required (To)."
        )

    top = config.get("top")
    if top is not None and top != "":
        try:
            _n = float(top)
        except (TypeError, ValueError):
            _n = None
        if _n is None or _n != int(_n):
            raise ConnectorConfigError(
                "transcript_all_list: \"top\" must be a integer, got "
                f"{top!r}."
            )

    out: dict[str, Any] = {}
    _value = config.get("top")
    if _value is not None and _value != "":
        out["$top"] = int(float(_value))
    _value = config.get("skipToken")
    if _value is not None and _value != "":
        out["$skiptoken"] = str(_value)

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/v1.0/users/"
        + quote(str(config.get("userId") or ""), safe="")
        + "/onlineMeetings/getAllTranscripts(meetingOrganizerUserId='"
        + quote(str(config.get("userId") or ""), safe="")
        + "',startDateTime="
        + quote(str(config.get("startDateTime") or ""), safe="")
        + ",endDateTime="
        + quote(str(config.get("endDateTime") or ""), safe="")
        + ")"
    )

def transcript_all_list(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """List every transcript of the meetings one user organised, in a time window."""
    return call(
        descriptor(),
        operation=OPERATION,
        method=METHOD,
        path=PATH,
        json_body=body(config),
        config=config,
        credentials=credentials,
        mode=mode,
        connection_id=connection_id,
        attempts=attempts,
    )
