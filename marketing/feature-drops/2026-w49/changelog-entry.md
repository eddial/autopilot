{% update date="2026-11-30" tags="new-releases,improvements,fixes" %}
## Week 49: more room to work, new charts and fewer clicks

{% embed url="https://www.youtube.com/watch?v=VIDEO_ID" %}

This week makes the daily work lighter. Requests, pages and Agent chats can use the full width of the screen, a request marked as completed can be brought back, and a file the Agent made is saved in one click. Live widgets gain four charts, and Configure shows every part of a workspace with a pin button on each row.

### New features

* **Ask the Agent for a funnel or a doughnut.** Live widgets can be a funnel, a pie, a doughnut or a split bar. Ask the Agent in plain words, for example for this month's orders as a funnel by stage and the open orders per customer as a doughnut, and it builds the chart from your data table. A funnel shows each stage with its share of the stage before. A pie or doughnut puts the largest part first and adds everything past the fifth up into **Other**. [Live widgets](https://docs.lleverage.ai/run-operations/overview/live-widgets)
* **What a chat made and used, at the top of the chat.** An Agent chat has buttons at its top right for what belongs to it. **Context** shows a count and lists what the chat made and used: workflows, data tables, files and connections. Point at it for a look, or click to keep it open while you read on. A button only shows when it has something in it, so the chat keeps its full width. [Chat and sessions](https://docs.lleverage.ai/run-operations/agent/chat-and-sessions)
* **Save a file to Workspace Files in one click.** When the Agent hands back a file, such as a weekly order report, **Save to Workspace Files** in the file's header saves it straight to the top level of Workspace Files and tells you the name it was saved as. It works for PDFs, images, HTML, CSV and every other file the Agent presents. A name that is taken becomes "name (2)". [Session workspace](https://docs.lleverage.ai/run-operations/agent/session-workspace)
* **Give a request the full width.** An open request has a button at its bottom right, **Use the full width**. Turned on, the text, the form, the line items and the comments fill the pane, so an order with many columns shows them all. Pages and Agent chats have the same button, and the choice is remembered in your browser for all three. [Request inbox](https://docs.lleverage.ai/run-operations/request-inbox)
* **Undo a request you marked as completed.** Marking a request or a session as completed shows **Undo** in the message that confirms it, in the sidebar, on the Sessions page and in the request itself. The row folds out of the list, and **Undo** puts it back where it was. [Request inbox](https://docs.lleverage.ai/run-operations/request-inbox)
* **Pin any page to the sidebar from Configure.** Configure lists every part of a workspace in groups: Automations, Context, Sessions, Monitoring, Integrations and Settings. Each row says what the page is for and carries **In sidebar** when it is pinned. Builders point at a row for **Pin to sidebar** or **Unpin**. [Navigation](https://docs.lleverage.ai/run-operations/overview/navigation)

### Improvements

* **Drag line items taller.** A request's line items table has a grip on its bottom edge when it holds more than three rows. Drag it down to see more rows, up to all of them, and double-click it to go back to the usual height. [Request inbox](https://docs.lleverage.ai/run-operations/request-inbox)
* **Make a section from the sidebar.** Right-click empty space in the sidebar for **Create section** and type its name in place, then drag pages into it. Right-click a section to change its icon or remove it, and its pages stay in the navigation. **Create page** is in the same menu. [Navigation](https://docs.lleverage.ai/run-operations/overview/navigation)
* **Builders can edit the navigation.** Builders set the whole navigation of a workspace, pins and settings both, such as **Recent Sessions** and the **External Support Link**. Other workspace settings stay with Admins.
* **One toolbar on every list.** Workflows, Tables, Knowledge, Skills, Pages, Files, Schedules, Connections, Chats, Requests and the other list pages have the same controls in the title row: search, filter, sort, the grid and list toggle, and **New**. The filter button shows how many filters are on.
* **Widget controls on hover.** Point at a live widget for its controls in a small bar above its top right corner: where its data comes from, and refresh. At rest the widget uses the whole card. [Live widgets](https://docs.lleverage.ai/run-operations/overview/live-widgets)
* **Table views in one menu.** A data table's views, such as Default and Board, are in a menu at the left of the table's toolbar. [Tables](https://docs.lleverage.ai/build-and-improve/intelligence/tables)
* **Gemini 4 for the Agent.** Gemini 4 Hydrogen and Gemini 4 Neon are in the Agent's model picker, and Gemini 4 Carbon joins them for workflows. [AI models](https://docs.lleverage.ai/administer-and-govern/control/ai-models)
* **More.** The **+** in the Agent's message box lists Upload, Skills, Workflows, Tables and Connections on one level, and **Upload** opens the file picker straight away. A schedule is made and edited in a window over the list. Sessions sits under Monitoring. On a phone, every page has a header bar with the menu button. Pages load with one loader, the Lleverage mark. The button for a new chat reads **New Agent Session**.

### Fixes

* Steps the Agent adds to a workflow land clear of the steps already on the canvas.
* When the Agent writes text partway through its work, the steps that follow show under that text, in the order they happened.
* A chat with a PDF too large for the model carries on with the PDF's text, and a password-protected PDF is set aside with a note instead of stopping the chat.
* A workflow step's account menu offers only the connections of its workspace.
* A reply typed to an approval card stays in the chat after the run.
* Work handed over from a voice call reads as finished once it is.
* **Download** in the file panel works for files up to 256 MiB.
* Switching workspace from a page opens the other workspace's home page.
* On the Activity table, a column with a long name keeps its filter and move buttons.
* Dynamics 365 Finance & Operations batch errors show the reason F&O gives.
{% endupdate %}
