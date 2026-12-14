# Feature Drop · Week 51: shortlist

Window: merged Fri 11 Dec – Sun 13 Dec 2026 (144 PRs).
The brief gave Mon 7 Dec as the start, but Week 50 (AP-498, still in review, not yet in the changelog) covers merges up to Thu 10 Dec, and its shortlist hands three panes (#12828, 11 Dec) to this week. Starting on 7 Dec would show 7–10 Dec twice. If Week 50 changes its window, this one moves with it.
Production: app, agent-service, workflow-service, session-service, channels-service and data-service all at 75dcbda (deployed 14 Dec, 07:29–07:40 UTC). Every PR merged in the window is an ancestor of that build.

Theme: three panes, a workspace you can focus on, and the Agent tidies your workspace.

## Chapters (in order)

| # | Module | Chapter | PRs | Live |
| --- | --- | --- | --- | --- |
| 1 | Agent | Every chat keeps / the page beside it | #12828, #12841, #12881, #12882 | live, no flag on the panes (#12841 only checks `conversational-requests` for the requests in the title list) |
| 2 | Navigation | Click a workspace / to work in just that one | #12877, #12903, #12906, #12908, #12952 | live, no flag |
| 3 | Agent | Ask the Agent / to tidy up a workspace | #12849, #12801, #12854 | live, no flag: offered in a workspace chat that can reach the page and pin tools (`canUpgradeWorkspace`) |
| 4 | Agent | Ask for an Overview page / built from how you work | #12955 | live, no flag: Builders and Admins in an interactive workspace chat (`canBuildOverviewPage`) |
| 5 | Agent | The Agent's questions / come with a recommendation | #12864 | live, no flag. The hint, Recommended badge and "Use recommended" are in the question card for everyone; the design interview that asks them most is for builders |

Placement (narrative.md):

| Chapter | For | Moves | Differentiator | Example |
| --- | --- | --- | --- | --- |
| Three panes | everyone | faster to work: the chat and its page stay together | 3 | A chat about held orders beside the Held orders page |
| Workspace focus | everyone | faster to work across teams | 2 | Focus on Order intake, then back to Finance and Purchasing |
| Tidy up a workspace | builder | faster to implement, a team's workspace stays usable | 2, 7 | Three old Overview pages merged into one, a test page unpinned |
| Overview page | builder, manager | operation visible; people see their own work | 2, 3 | Order intake: requests lead the page, who handles what |
| Recommended answers | builder | people steer the agents with less effort | 4 | Setting up a supplier invoice check: three questions, one click |

## Also new (card 2)

| Row | PRs | Live |
| --- | --- | --- |
| GPT-6.3 Astra for the Agent | #12902 | live, in the Agent's model picker |
| Exports download by themselves | #12848 | live |
| Why a table can't be edited | #12653 | live ("This table is in Read-only mode", "This workspace is archived") |
| Chats and pages open faster | #12837, #12884, #12894 | live |
| A run that skips its email fails | #12939 | live, scheduled Agent runs |

Changelog only: page panel closes at once (#12881); "Show page" button hidden when there's no page (#12866); even gaps on pages (#12954); clearer Sign out icon (#12953); no automatic bold on trailing questions (#12878). Fixes: quoted Search Web queries return results again (#12896); SharePoint sites with a path work (#12904); Dynamics 365 F&O sales orders (#12863); sub-agent card stops spinning (#12852); page links keep their path (#12936). Left out of the fixes: the person task opener (#12921), person tasks are behind `conversational-requests`.

## Docs pull requests

Merged in the window: none. (#53, Run Code returns a file, merged 9 Dec and is in Week 50.)

Open:
- #51 Applets on custom pages: left out, behind `applets` (and the page sharing behind `applets-sharing`, off in production).
- #37 Processes, Steps, Cases: left out, behind `processes`.
- #39 Features shipped since the July docs audit: not a feature, a docs catch-up.
- #20 MCP tool renames in plugin 0.7.0: not a feature of this window (October).

## Left out

- Organisation Connections redesign (#12814): behind `organisation-connections`, which the code can't settle for customers.
- Organisation chat moved onto the personal workspace's chat (#12868): personal workspaces are behind `personal-workspaces`.
- Memory layers drawn while loading (#12876): Week 49 couldn't settle whether Memory is on for customers; left out to be safe.
- Native page screen in the iOS and Android apps (#12755, #12824): no store release confirmed in the window.
- Applets, components, public links, person Steps opening an applet, process map and Cases (#12795, #12809, #12843, #12905, #12916, #12926, #12675, #12963, #12847, #12845): behind `applets`, `applets-sharing`, `processes` or public links.
- Pipedream code removal (#12345–#12358): no change for customers (Pipedream steps were swapped in Week 50).
- Design-interview skill as a chapter of its own: shown through chapter 5's question card.
- Build, CI, staging and test work.
