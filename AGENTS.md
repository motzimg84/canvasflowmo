# Architecture decisions

- Record activity completion timestamps in a database trigger on status transitions, and clear them when reopened, so UI and AI updates share one authoritative completion boundary.
- Use the shared activity alarm utility for both active and frozen Gantt end dates, preserving planned duration rather than writing visual growth into stored records.
- Use dnd-kit with dedicated card handles and column drop targets, reusing the existing status mutation, to support pointer and keyboard moves without interfering with card controls.
