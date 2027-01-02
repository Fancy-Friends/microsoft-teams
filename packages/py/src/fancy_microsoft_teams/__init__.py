# GENERATED FILE — do not edit.
#
# Emitted from provider/manifest.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/manifest.json (or weaver's template/) and regenerate:
#
# npm run provider -- microsoft_teams

"""Microsoft Teams for Python.

The service descriptor, its faker, its delivery contract, and one function
per operation — plain HTTP on the stdlib, no vendor SDK and no runtime
dependency.
"""

from __future__ import annotations

from ._fake import FakeValues
from .actions.ai_insight_get import ai_insight_get
from .actions.ai_insight_list import ai_insight_list
from .actions.attendance_record_list import attendance_record_list
from .actions.attendance_report_list import attendance_report_list
from .actions.meeting_create import meeting_create
from .actions.meeting_create_or_get import meeting_create_or_get
from .actions.meeting_delete import meeting_delete
from .actions.meeting_find import meeting_find
from .actions.meeting_get import meeting_get
from .actions.meeting_update import meeting_update
from .actions.recording_all_list import recording_all_list
from .actions.recording_get import recording_get
from .actions.recording_list import recording_list
from .actions.subscription_create import subscription_create
from .actions.subscription_delete import subscription_delete
from .actions.subscription_renew import subscription_renew
from .actions.transcript_all_list import transcript_all_list
from .actions.transcript_get import transcript_get
from .actions.transcript_list import transcript_list
from .faker import respond
from .service import BASE_URLS, CONNECTOR_API_VERSION, REQUIRES, SANDBOX, SERVICE, TITLE, descriptor
from .triggers import recording_created, transcript_created

__version__ = "0.3.1"

__all__ = [
    "BASE_URLS",
    "CONNECTOR_API_VERSION",
    "REQUIRES",
    "SANDBOX",
    "SERVICE",
    "TITLE",
    "FakeValues",
    "ai_insight_get",
    "ai_insight_list",
    "attendance_record_list",
    "attendance_report_list",
    "descriptor",
    "meeting_create",
    "meeting_create_or_get",
    "meeting_delete",
    "meeting_find",
    "meeting_get",
    "meeting_update",
    "recording_all_list",
    "recording_created",
    "recording_get",
    "recording_list",
    "respond",
    "subscription_create",
    "subscription_delete",
    "subscription_renew",
    "transcript_all_list",
    "transcript_created",
    "transcript_get",
    "transcript_list",
]
