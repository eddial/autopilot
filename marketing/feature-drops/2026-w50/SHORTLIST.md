# Feature Drop · Week 50: shortlist

Window: merged Mon 30 Nov – Thu 10 Dec 2026 (853 PRs). Week 49 ended Sun 29 Nov and is the last drop in the changelog, so the window starts the day after. The brief gave Fri 4 Dec as the start, which would have left 30 Nov – 3 Dec in no drop.
Production: app, agent-service, workflow-service, session-service, channels-service and data-service all at 3aa9377 (deployed 11 Dec, app at 12:27 UTC). Every PR merged in the window is an ancestor of that build.

Theme: one sidebar for the whole organisation, and the Agent hands you real files.

## Chapters (in order)

| # | Module | Chapter | PRs | Live |
| --- | --- | --- | --- | --- |
| 1 | Navigation | Every workspace / in one sidebar | #12655, #12781, #12790, #12770, #12769 | live, no flag in the sidebar, its parts or the dashboard layout |
| 2 | Agent | Ask for a spreadsheet / and get an Excel file | #11950, #11956 | live: the document tools are registered whenever workspace files are set (agent.service.ts), no flag. Preview in the file pane (xlsx viewer) |
| 3 | Workflows | Start a workflow / from a Slack message | #12356 | live: the receiving route was dark until the signing secret was set; LLE-21348 (secret and path) done 5 Dec |
| 4 | Notifications | For you, Mentions and All / in Notifications | #11933, #11884, #12321 | live, no flag |
| 5 | Pages | Split a metric chart / by another metric | #11938 | live, no flag (widget editor and live widgets; `live-widgets` is on for customers) |
| 6 | Monitoring | See what each step / of a run cost | #12175 | live, no flag; builders only, as the run's Usage block |

Placement (narrative.md):

| Chapter | For | Moves | Differentiator | Example |
| --- | --- | --- | --- | --- |
| One sidebar | everyone | faster to work across teams | 2 | Order intake, Finance and Purchasing side by side |
| Excel file | operator, manager | operation visible | 6 | Open orders per customer from Exact Online, totals as formulas |
| Slack trigger | builder | more steps run on their own | 6 | Orders posted in #orders start the order intake workflow |
| Notification tabs | operator | people asked only for what needs them | 3 | A comment that mentions Eva on a held order |
| Split metric chart | manager | operation visible (mistakes per customer) | 5 | Fields filled correctly, per customer, per week |
| Cost per step | builder | operation visible (cost) | 5 | Which step of the order intake run drives its cost |

## Also new (card 2)

| Row | PRs | Live |
| --- | --- | --- |
| Ask the Agent for a PowerPoint | #11961 | live, same tools as the Excel chapter. No preview in the app, so not a chapter |
| Gmail actions for the inbox | #12677 | live, native actions |
| Update matching rows on import | #11863 | live, through the Agent and the MCP |
| Links in table records | #12768 | live |
| See the page the Agent sees | #11849 | live ("Looking at" chip, still in agent-context-chips.tsx at 3aa9377) |
| Swap a removed Pipedream step | #12344, #12354 | live. Pipedream switched off on 4 Dec; Action needed in the changelog |

Changelog only: notifications select all (#11884) and delete (#12321); reopen the last chat (#11835); Excel from .msg/.eml attachments (#11949); Gmail account chooser (#11960); a connection's missing actions turned on from an approval card (#12133); the Agent stops asking before every project-file save and table write (#12446, #12644); Assignee column in Activity (#12020); last table column resizable (#11924); a list filter up to and including today (#12213); count of active metric filters (#12598); option labels in charts and table badges (#12256, #12327); dates on a real time axis (#12250); theme as a labelled submenu (#12803); dictation waveform (#12782, #12798); help in one menu with the academy and G2 links (#11922, #12174, #12597); "Monitoring" everywhere (#12197); "Library" is "Context" (#12769); pinned chats show their pin (#12772); the Agent builds text files in a Run Code step (#12666, docs #53); saved formulas show in canvas pickers (#12723). Fixes: #11880, #11882, #11909, #12095, #12109, #12517, #12565, #11940, #12296.

## Docs pull requests

Merged in the window:
- #53 Run Code can return a file: in, as a changelog line (app #12666, the Agent now builds .txt and .csv files in a Run Code step; live).
- #50 Entra consent permissions: not used. Directory sync is behind `directory-sync`.
- #49 Remove the External Support Link: not a feature (#11925); folded into "help in one menu".
- #52 Week 49 changelog, #43, #47, #48 Academy: not features.

Open:
- #51 Applets on custom pages: left out, behind `applets` (and its organisation allowlist).
- #37 Processes, Steps, Cases: left out, behind `processes`.
- #39 Features shipped since the July docs audit: not a feature, a docs catch-up.
- #20 MCP tool renames in plugin 0.7.0: not in this window (October).

## Left out

- The Excel file opened "full screen" (#12061): replaced on 11 Dec by the three-pane layout (#12828), so the button is gone.
- Three panes (#12828, #12841): merged 11 Dec, after the window. Next week. The video's screens already use it where the Agent opens a file.
- Duplicate a page, change its icon, rename a section from the sidebar's right-click menu (#12142, #12145, #12146): the sidebar was rebuilt by #12655 the week after; Duplicate is no longer in the sidebar's menu at 3aa9377.
- Applets, apps on their page, drawings, maps, public page links, guest task links (#12167, #12069, #12414, #12407 and on): behind `applets`, `page-public-links`, `external-guest-tasks`.
- Sharing a page or file with the organisation, resource shares, blocking agents (#11892, #11983, #12416, #12360): behind `page-organisation-share` or the access model rollout, not settled for customers.
- Processes, Cases, the board, process map (#11850, #12697, #12730 and on): behind `processes`.
- Personal workspaces and their memory (#11883, #11889, #11942, #11945): behind `personal-workspaces`.
- Live library charts in chat (#12147): only where applets are on.
- Code Mode, sub-agents, sandbox, access model, billing and performance work: groundwork or behind flags.
