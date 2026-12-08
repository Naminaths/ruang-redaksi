# Browse the home agenda by date

**Author** Rhaichan Rasyid  
**Date** 2026-12-03  
**Status** Reviewed. The author approved the short-month rule and requested implementation.

## Overview

Widi and team members can browse their home agenda one day, week or month at a time. A selected date determines which period is shown. Switching views keeps that date. Previous and Next move one period at a time. Return to current period uses today's date in Jakarta and keeps the current view.

## Goals and boundaries

Show each accessible task once when its deadline or a scheduled work date falls within the selected dates. Weeks run Monday through Sunday, inclusive. Use the latest task status, even when viewing past dates. For example, a Tuesday assignment approved on Thursday appears approved when Tuesday is opened again. A member browsing last Tuesday who switches to Week sees the week containing that Tuesday; switching to Month shows its calendar month. This request concerns the home agenda of Ruang Redaksi.

## Analysis

Six independent reviewers examined the design, existing code, purpose, clarity, implementation steps and document structure. They found three points that affect what people will see.

- Browsing Tuesday must not make the app behave as if today were Tuesday. The app currently uses the real Jakarta date to load its daily sample workspace and label overdue work. Keep that date for reading and updating tasks. Use the selected date only to filter the home agenda. Access checks still use the active profile.
- Some months have no 29th, 30th or 31st. Approved rule for Month navigation: remember the preferred day and use the last available day in a shorter month. January 31 → February 28 → March 31 in 2027. If the user goes straight back from February, restore January 31. Switching to Day while in February shows February 28. February 2028 ends on the 29th.
- A task can match through both its deadline and several work dates. Count it once in the agenda and show it once in its queue. A priority or deadline panel can still link to it. An empty period should show its dates and keep the navigation available. While project records are loading, or if loading fails, avoid claiming that the period is empty.

## Alternatives weighed

The user chose current status when browsing earlier dates. Reconstructing status from the selected day would give a different answer for the Tuesday task approved on Thursday. Resetting to the present on every view change would lose the Tuesday that the user chose. For short months, moving permanently to the 28th is simpler, but returning to January would lose the original 31st. The review recommends remembering that original day for consecutive month steps.

## Decisions and checks before implementation

1. Open on the current Jakarta day. Label the views Hari, Pekan and Bulan. Show the actual date or range next to Previous, Next and Return to current period. Keep the active view when returning.
2. Reuse the existing date-range and task-access functions. Keep the browsing date separate from the real date used by notifications, reporting, Google Calendar and task updates. No additional service or stored copy of the agenda is needed for this design.
3. Check switching from a Tuesday to its Monday–Sunday week across a year boundary, then to the month containing that Tuesday. Check both ordinary and leap-year February and navigation out of an empty month.
4. Test with a persistent project assignment that was scheduled Tuesday and approved Thursday. From Tuesday's agenda verify its latest decision and task detail. Check a deadline-only task, a work-date-only match and overlapping dates. Verify Widi's team view and a member's own and shared tasks on desktop and mobile.
5. The author approved using the last available day of a shorter month and restoring the preferred day when available.
