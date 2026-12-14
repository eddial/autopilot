# Feature Drop · Week 50: chapter specs

Theme: one sidebar for every workspace, and Excel files from the Agent. Six chapters, canvas style, 1440 × 1440.
Window: merged Mon 30 Nov – Thu 10 Dec 2026, live in production (app, agent-service, workflow-service, session-service, channels-service and data-service at 3aa9377, deployed 11 Dec).
Footer: "Feature Drop · Week 50". `CHAPTER({ n, total: 6, module, footerLeft: "Feature Drop · Week 50", title, line })`.

People: Eva Visser (EV), Tom de Groot (TG), Mila Jansen (MJ). Organisation workspaces: Order intake (the one we're in), Finance, Purchasing.
Data: orders, POs, Exact Online; Van Dijk Metaal, Kuipers Hout, Smit Elektro, Bakker Installatietechniek, Brouwer Verpakking, De Vries Bouw; euro amounts.

Shell (`app.js`, `app.css`, `fa-icons.js`): taken from Week 49 and rebuilt for the organisation navigation at 3aa9377 (#12655 and the sidebar PRs after it, #12828 three panes). See the comments in `app.js`.

## Chapters

| # | File | Module | Title | Source PRs |
| --- | --- | --- | --- | --- |
| 1 | `ch1-sidebar.html` | Navigation | Every workspace / *in one sidebar.* | #12655, #12781, #12790 |
| 2 | `ch2-excel.html` | Agent | Ask for a spreadsheet / *and get an Excel file.* | #11950, #11956 |
| 3 | `ch3-slack.html` | Workflows | Start a workflow / *from a Slack message.* | #12356 |
| 4 | `ch4-notifications.html` | Notifications | For you, Mentions and All / *in Notifications.* | #11933 |
| 5 | `ch5-split.html` | Pages | Split a metric chart / *by another metric.* | #11938 |
| 6 | `ch6-cost.html` | Monitoring | See what each step / *of a run cost.* | #12175 |

### 1. Every workspace in one sidebar
Opens on a page in Order intake (Overview with a few widgets), the new sidebar listing Order intake (open, its pages), Finance and Purchasing, Tasks and Chats at the foot.
- Beat 1 caption: "Every workspace in the sidebar.<br><em>With its pages.</em>" Click Finance's chevron: its loose pages, then its sections with pages under them, fold out (#12781).
- Beat 2 caption: "Click a page in another workspace.<br><em>It opens, the sidebar stays.</em>" Click a Finance page (e.g. "Invoices on hold"): the page pane changes, the breadcrumb reads Home › Finance › Invoices on hold.
- No zoom, or one held zoom on the sidebar while Finance folds out.

### 2. Ask for a spreadsheet and get an Excel file
Agent chat (three panes: the chat pane, the file in the page pane).
- Beat 1 caption: "Ask for a spreadsheet.<br><em>The Agent makes the Excel file.</em>" Eva types: "Make an Excel of open orders per customer from Exact Online, with a total row." The step "Created Spreadsheet" (tool-meta `xlsx_create`), a short reply, the file card "Open orders per customer.xlsx".
- Beat 2 caption: "Open it beside the chat.<br><em>The totals are formulas.</em>" Click the card: the workbook opens in the file viewer (xlsx viewer): header row styled, columns fitted, a total row; select the total cell and the formula bar shows =SUM(C2:C7).
- One zoom: the workbook while the total is selected.

### 3. Start a workflow from a Slack message
Workflow canvas of "Order intake" with the trigger "Slack: New Message" first, then the steps that follow (Read the order, Create sales order in Exact Online).
- Beat 1 caption: "Pick the channels to watch.<br><em>Every new message starts a run.</em>" The trigger's settings: Slack Account, Channel #orders, More Channels #orders-be.
- Beat 2 caption: "Leave out bots and threads.<br><em>Set both to Yes.</em>" Set Ignore Bot and Ignore Threads to Yes (the canvas shows the short labels, not the trigger's own "Ignore Bot Messages" and "Ignore Thread Replies").
- Beat 3 (optional): a message arrives in #orders and a run starts (the trigger's output sample: user, channel, text).

### 4. For you, Mentions and All in Notifications
The Notifications panel (the bell) over a page, open on For you.
- Beat 1 caption: "Notifications opens on For you.<br><em>What's sent to you, first.</em>"
- Beat 2 caption: "Mentions shows only<br><em>comments that mention you.</em>" Click Mentions.
- Beat 3 caption: "All shows everything,<br><em>as before.</em>" Click All: comments on shared requests, a workflow failure, a new member.
- Unread counts per tab.

### 5. Split a metric chart by another metric
A page with a metric chart: "Fields filled correctly" per week, one line. The widget editor.
- Beat 1 caption: "Pick a metric under Split by.<br><em>One line per customer.</em>" Split by: Customer → four or five lines.
- Beat 2 caption: "Group by it instead.<br><em>One bar per customer.</em>" Optional.

### 6. See what each step of a run cost
Monitoring: a run of "Order intake" opened, its trace with steps.
- Beat 1 caption: "Point at a step's status.<br><em>See what it was billed.</em>" Hover the Agent step: "Cost €0.0381 · billed model usage".
- Beat 2 caption: "The steps add up<br><em>to the run's cost.</em>" Hover another step; the run's Usage shows the total.

## Also new (card 2)
Ask the Agent for a PowerPoint (#11961) · Gmail actions for the inbox (#12677) · Update matching rows on import (#11863) · Links in table records (#12768) · See the page the Agent sees (#11849) · Swap a removed Pipedream step (#12344, #12354).

Left out and placement: see `SHORTLIST.md`.
