# Feature Drop · Week 49: shortlist

Window: merged Thu 26 Nov – Sun 29 Nov 2026 (214 PRs: 135, 42, 17, 20). Week 48 ended Wed 25 Nov and is the last drop in the changelog, so the window starts the day after. The task's brief gave Mon 23 Nov as the start; 23–25 Nov went out in Week 48's second version.
Production: app, agent-service, workflow-service, session-service, channels-service and data-service all at 76c2613 (deployed 30 Nov 08:22–08:32 UTC). `origin/main` of the monorepo is an ancestor of that build, so every PR below is in it.

Theme: more room to work, new charts and fewer clicks.

## Chapters (in order)

| # | Module | Chapter | PRs | Live |
| --- | --- | --- | --- | --- |
| 1 | Pages | Ask the Agent for a funnel / or a doughnut | #11340 | live: the four charts are in the one list the live widget tools read, gated by `live-widgets` only (on for customers) |
| 2 | Agent | What a chat made and used, / at the top of the chat | #11745, #11747 | live, no flag. Shown: Context. Not shown: Progress (person tasks and setup cards), Getting Started (onboarding), Memory (`agent-memory`, not settled) |
| 3 | Agent | Save a file to Workspace Files / in one click | #11677, #11755 | live, no flag |
| 4 | Requests | Give a request / the full width | #11662, #11680, #11695 | live, no flag |
| 5 | Requests | Undo a request / you marked as completed | #11702 | live, no flag |
| 6 | Navigation | Pin any page to the sidebar / from Configure | #11745, #11751 | live, no flag. Rows behind a flag are left off the screen: Processes (`processes`), Tasks (`conversational-requests`), Memory (`agent-memory`) |

## Also new (card 2)

| Row | PRs | Live |
| --- | --- | --- |
| Drag line items taller | #11684 | live |
| Make a section from the sidebar | #11745, #11699 | live |
| One toolbar on every list | #11745, #11740 | live |
| Widget controls on hover | #11776 | live (`live-widgets`) |
| Table views in one menu | #11740 | live |
| Gemini 4 for the Agent | #11721, #11692, #11712 | live: the PR says both models answer through production |

Changelog only: builders can edit the navigation (#11699), the + menu in the composer on one level (#11740), one loader instead of skeletons (#11740), schedules created in a dialog (#11740), Sessions under Monitoring (#11740), a header bar on phones (#11740), the account menu (#11740), page headers with just the title and "New Agent Session" (#11745), Create page from a right-click in the sidebar (#11745), the full-width button on pages and the Agent page (#11680), Undo on the Sessions page (#11702), softer motion (#11700, #11703). Fixes: #11715, #11722, #11789, #11799, #11823, #11705, #10666, #11764, #11746, #11793, #11775, #11800.

## Left out

- Applets, their blocks (chart, table, button, multi-step form, upload, filter) and their place on pages and in tasks (#11601, #11607, #11615, #11661, #11759, #11774, #11782, #11787 and on): behind `applets` and its organisation allowlist, off for everyone.
- Processes, Cases, the board, entry guards, the case page (#11541, #11620–#11660, #11769 and on): behind `processes`.
- Person tasks and "app" tasks (#11709, #11730, #11818, #11822): behind `conversational-requests`.
- Code-mode workflow programs and moving a session to a Linux sandbox (#11566–#11578, #11616–#11698, #11673, #11686, #11688): behind flags, groundwork.
- Usage commitment billing (#11595, #11714, #11807): set per account by Lleverage; nothing a customer turns on. Not settled whether any customer account is on it, so left out.
- The Agent checking how a changed widget is drawn (#11071): works in the background, nothing to show on screen. Could be a changelog line next week once it has run in production for a few days.
- Access model, org scope batches, directory sync copy: groundwork, or behind `directory-sync` and the enterprise tier.

## Docs pull requests

| PR | State | What happened |
| --- | --- | --- |
| #46 Document the 190 MiB multipart upload limit (merged 28 Nov) | merged in the window | documents a limit the API endpoint already had (LLE-16629); not a feature |
| #44, #45 Changelog: Week 48 (merged 26 Nov) | merged in the window | last week's entry and its video link |
| #43 Academy: new section with the first three guides | open, draft | guides, no product feature behind it |
| #39 Document the features shipped since the July docs audit | open | backfill of weeks 37–46, no new feature |
| #37 Processes, Steps, Cases, the board | open, draft | behind `processes`: left out, not live |
| #20 MCP tool renames in plugin 0.7.0 | open, draft | October, plugin, not this week's product |

No chapter came from a docs PR this week. No docs page yet covers the Context button, one-click save, the full-width button or the new Configure page: the changelog links the pages that exist.

## Placement (narrative.md)

| # | Feature | For | Moves | Diff. | Example |
| --- | --- | --- | --- | --- | --- |
| 1 | Ask the Agent for a funnel or a doughnut | manager, builder | operation visible | 2, 7 | Order intake: orders by stage, open orders per customer |
| 2 | What a chat made and used | operator, builder | more control and trust | 2 | Order intake: the workflow, table, file and connection behind this morning's bookings |
| 3 | Save a file to Workspace Files in one click | operator | faster to implement; the team keeps what the Agent makes | 2 | Order intake: the weekly order report |
| 4 | Give a request the full width | operator | people get asked only for what needs them, and can read it | 3 | Order intake: approving an order with eight lines |
| 5 | Undo a request you marked as completed | operator | people steer; more control | 3 | Order intake: a price difference closed too early |
| 6 | Pin any page to the sidebar from Configure | builder | champions set the workspace up for the team | 1, 2 | Order intake: Schedules pinned for the order desk |
