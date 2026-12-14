# Feature Drop · Week 51: chapter specs

Theme: three panes, and the Agent sets up your workspace with you. Five chapters, canvas style, 1440 × 1440.
Window: merged Fri 11 Dec – Sun 13 Dec 2026, live in production (app, agent-service, workflow-service, session-service, channels-service and data-service at 75dcbda, deployed 14 Dec 07:29–07:40 UTC). Week 50 covers up to Thu 10 Dec (SHORTLIST.md).
Footer: "Feature Drop · Week 51". `CHAPTER({ n, total: 5, module, footerLeft: "Feature Drop · Week 51", title, line })`.

People: Eva Visser (EV), Tom de Groot (TG), Mila Jansen (MJ). Workspaces "Order intake", "Finance", "Purchasing".
Data: orders, invoices, POs, Exact Online; Van Dijk Metaal, Kuipers Hout, Smit Elektro, Bakker Installatietechniek, Brouwer Verpakking, De Vries Bouw; euro amounts.

Shell (`app.js`, `app.css`, `fa-icons.js`), taken from the Week 50 work (3aa9377, the new organisation sidebar) and read again at 75dcbda:
- Workspace rows (#12877, #12903, #12908): the disclosure chevron left of the row, always visible, no fill; the mark a round letter that stays; on hover only New page and •••; the Focus button is gone. Open pages sit behind a guide line (ml 8, 1px, pl 8), 2px apart; section labels 12px muted. A selected row fills with --border. Chat rows 4px apart. `APP.sidebar` takes `o.focus` (a focused workspace) and `o.curOpen`.
- `parts/pane.css`: the three panes (#12828, #12841): the agent pane beside the page (40% of the room, agent surface, 1px right border, 12px radius on its right, a 50/50 nav/card backdrop) or chat-only (`.tray.full`: no border or radius, the chat centred at 768px). The pane's header: title (14/400) and ⋯, then Progress and Context, Float, Close agent; Show page (piSidebar) in chat-only.
- `parts/ask.css`: the Agent's question card (#12864), docked above the composer with "Waiting for you", and the answered card.

## Chapters

| # | File | Module | Title | Source PRs |
| --- | --- | --- | --- | --- |
| 1 | `ch1-panes.html` | Agent | Every chat keeps / *the page beside it.* | #12828, #12841, #12881, #12882 |
| 2 | `ch2-focus.html` | Navigation | Click a workspace / *to work in just that one.* | #12877, #12903, #12906, #12908, #12952 |
| 3 | `ch3-tidy.html` | Agent | Ask the Agent / *to tidy up a workspace.* | #12849, #12801, #12854 |
| 4 | `ch4-overview.html` | Agent | Ask for an Overview page / *built from how you work.* | #12955 |
| 5 | `ch5-recommend.html` | Agent | The Agent's questions / *come with a recommendation.* | #12864 |

Chapter 1: a chat in the sidebar brings back the page it remembers (tray-chat-address.tsx); Close page gives the chat the full width. No zoom: the panes are the point.
Chapter 2: the click focuses Finance and opens its Overview; the second click goes back to all workspaces and folds Finance again. No zoom.
Chapter 3: the proposal comes through ask_user, the changes land in the sidebar one at a time with a line each. No zoom.
Chapter 4: the findings and two questions in the chat, then the new pin and the page. No zoom: a zoom as wide as the page pane would cut through the page's second row.
Chapter 5: the agent pane is widened (people resize it; it's remembered) so the one zoom, edge to edge on the pane, shows the whole foot: the question card and the composer.

Also new (card 2): GPT-6.3 Astra for the Agent (#12902) · exports download by themselves (#12848) · why a table can't be edited (#12653) · chats and pages open faster (#12837, #12884, #12894) · a scheduled run that skips its email fails (#12939).

Not confirmed from the code:
- Chapter 3: the Agent's exact wording and whether it shows tool steps for the pin and page tools; the chapter shows the skill's one line per change and no tool rows.
- Chapter 4: how the `waiting-on-you` block and the request chart draw on a page; the chapter draws them as plain cards. Opening the new page from its pin is a normal nav click.
- Chapter 5: the single "Waiting for you" row sits above the docked card in the footer, as agent-chat.tsx draws it.
