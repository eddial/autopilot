{% update date="2026-12-07" tags="new-releases,improvements,fixes" %}
## Week 50: one sidebar for every workspace, and Excel files from the Agent

{% embed url="https://www.youtube.com/watch?v=TNafDcH6xPs" %}

This week puts the whole organisation in one sidebar: every workspace you can open, its sections and pages, and your tasks and chats from all of them. The Agent makes Excel files and PowerPoint decks, a workflow can start from a Slack message, and Notifications splits what is meant for you from everything else. Builders see what each step of a run cost, and a metric chart can be split by another metric.

### New features

* **Every workspace in one sidebar.** The sidebar lists every workspace you can open, each with its pages. Open a workspace's chevron to see its pages and sections without leaving the page you are on, and click a page to go there. Your tasks and chats from every workspace sit at the foot of the sidebar. The top bar holds back and forward and the breadcrumb, and every page has the same header with its title. [Navigation](https://docs.lleverage.ai/run-operations/overview/navigation)
* **Ask for a spreadsheet and get an Excel file.** Ask the Agent for a spreadsheet, for example the open orders per customer from Exact Online with a total row, and it makes an .xlsx file with styled headers, columns sized to their contents and working formulas. The file opens beside the chat, and you can download it or save it to Workspace Files. [Session workspace](https://docs.lleverage.ai/run-operations/agent/session-workspace)
* **Start a workflow from a Slack message.** The **Slack: New Message** trigger starts a workflow when someone posts in a Slack channel or a direct message the Lleverage app is in, within seconds. Pick a **Channel** and, if you like, **More Channels**. Set **Ignore Bot** and **Ignore Threads** to Yes to leave those out, and **Resolve Names** passes on people's and channels' names instead of their IDs. Publishing checks that the app is in every channel and says which to invite it to. [Triggers](https://docs.lleverage.ai/build-and-improve/automate/build-a-workflow/triggers)
* **For you, Mentions and All in Notifications.** A workspace's **Notifications** page opens on **For you**: mentions, requests assigned to you, tasks, alerts and anything else sent to you. **Mentions** shows only comments that mention you, and **All** shows everything, including comments on shared requests and workflow failures. Each tab shows how many are unread, and **Mark all as read** works on the tab you are on. [Request inbox](https://docs.lleverage.ai/run-operations/request-inbox)
* **Split a metric chart by another metric.** A chart of a tracked metric can be split by another metric recorded in the same run, for example "Fields filled correctly" per customer. Over time you get one line per value, by value one bar per value. In the widget editor, pick the metric under **Split by**. Runs that recorded nothing for it show as **No value**, so the split adds up to the whole. [Metrics](https://docs.lleverage.ai/administer-and-govern/control/metrics)
* **See what each step of a run cost.** In a run's trace in Monitoring, point at a step's status to see what its model calls were billed, for example "Cost €0.0381 · billed model usage". An Agent step shows its session's cost, and the step costs add up to the run's cost. Amounts are in your organisation's billing currency. Builders see it, as they see the run's Usage. [Monitoring](https://docs.lleverage.ai/build-and-improve/monitoring)

### Improvements

* **Ask the Agent for a PowerPoint.** The Agent makes .pptx decks with a cover, sections, bullets, two columns, key figures, tables, charts and images, in 16:9, 16:10 or 4:3. [Session workspace](https://docs.lleverage.ai/run-operations/agent/session-workspace)
* **Gmail actions for the inbox.** Workflows and the Agent can create a label, archive, star and mark messages important, replace or remove drafts and list the account's filters. Each is its own action, so a connection can ask for approval on one and not the others. [Gmail](https://docs.lleverage.ai/administer-and-govern/control/connections/gmail)
* **Update matching rows on import.** An import into a data table, through the Agent or the MCP server, can name a match field such as an External ID. Rows that match a record update it, the rest are added, and the result says how many were added, updated and unchanged. [Tables](https://docs.lleverage.ai/build-and-improve/intelligence/tables)
* **Links in table records.** A web address in a text field shows as a short link that opens in a new tab, in the grid, the record panel and the record page. [Tables](https://docs.lleverage.ai/build-and-improve/intelligence/tables)
* **See the page the Agent sees.** Above the Agent's message box, "Looking at" names the page you are on. Remove it and the Agent isn't told about the page until you move to another one. [Chat and sessions](https://docs.lleverage.ai/run-operations/agent/chat-and-sessions)
* **Swap a removed Pipedream step.** Pipedream switched its service off on 4 December. A workflow step that used it shows as removed, with its settings, and **Swap** puts the native step in its place where there is one, such as the Slack and Gmail triggers. **Action needed:** open workflows that used Pipedream steps, swap or replace them, pick the connection and publish again. [Triggers](https://docs.lleverage.ai/build-and-improve/automate/build-a-workflow/triggers)
* **More.** On the Notifications page, select every notification at once with the checkbox, and delete the ones you no longer need. The bell's notifications filter by **All**, **Mentions** and **Tasks**. The Agent unpacks the attachments of .msg and .eml files you give it. Activity has an **Assignee** column for who a paused run waits on. The last column of a data table can be resized. Charts show a select field's option labels, and line charts put dates on a real time axis. The theme is a submenu with **Organisation**, **Light**, **Dark** and **System**. Dictation is always visible in the message box, with a live level and a language menu. Connecting a Microsoft or Google account shows the account chooser. The Agent builds text files such as .txt and .csv in a Run Code step. **Library** is called **Context**.

### Fixes

* The Agent no longer asks for approval before every file save and table write in a workspace.
* Clicking **Download** on a request form's attachment no longer submits the form.
* A saved grid view opens with its saved sort.
* A mouse wheel scrolls a data table board down again.
* Stacked bar charts sort by their totals before the limit is applied.
* Long dropdowns on request forms open at once.
* Zooming a PDF in the attachment viewer is smooth.
* The Agent's replies show their formatting again.
{% endupdate %}
