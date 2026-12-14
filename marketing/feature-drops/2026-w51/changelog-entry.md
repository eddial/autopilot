{% update date="2026-12-14" tags="new-releases,improvements,fixes" %}
## Week 51: three panes, and the Agent sets up your workspace with you

{% embed url="https://www.youtube.com/watch?v=ps4bmvTaPfA" %}

This week the app works in three panes: the navigation, the Agent and the page, each changing on its own. Click a workspace to work in just that one. And the Agent looks after the workspace itself: it tidies one up and builds an Overview page from how the team works, and the questions it asks before it builds come with a recommended answer.

### New features

* **Every chat keeps the page beside it.** The Agent sits in its own pane beside the page you work on. Each chat remembers the page it was opened beside, so clicking a chat in the sidebar brings that page back with it, for example the weekly order report beside the Overview. **Close page** in the page's top bar gives the chat the full width, and **Show page** in the chat's header brings the page back. Files, skills and connections the chat opens show in the page pane, and the top bar switches between them. [Sessions and continuity](https://docs.lleverage.ai/run-operations/agent/chat-and-sessions)
* **Click a workspace to work in just that one.** Clicking a workspace in the sidebar opens its main page and shows only that workspace, its row at the top with its pages under it. Click the row again to see every workspace. The chevron to the left of each workspace opens and closes its pages without leaving the page you're on. [Project navigation](https://docs.lleverage.ai/run-operations/overview/navigation)
* **Ask the Agent to tidy up a workspace.** Ask the Agent in a workspace's chat to tidy up, review or upgrade the workspace. It says in two sentences what the workspace is for, then proposes its changes in one message: open on the Agent instead of an Agent pin, one Overview in place of old ones such as "Admin Overview", stray test pages unpinned, sections for the pages people use daily, and a few upgrades. After your yes it makes them one at a time and says what changed after each. It never deletes a workflow, table, record or skill. [Use the Agent](https://docs.lleverage.ai/run-operations/agent/getting-started)
* **Ask for an Overview page built from how you work.** Ask the Agent to build an Overview page. It reads the workspace's work, the last 30 days of activity and its members, then says in the chat what the workspace is for, where the activity is and who does what. It asks once whether that's right and who the page is for, proposes the page top to bottom and builds it after your yes, leading with the work that happens most: requests, cases, apps or chats. The page says who handles what, never how much each person does. For Builders and Admins. [Pages](https://docs.lleverage.ai/run-operations/overview/pages)
* **The Agent's questions come with a recommendation.** When the Agent asks before it builds, each question has a line on why it matters and marks the answer it recommends. On a card with several questions, **Use recommended** answers every open question with its recommended answer in one click. Before it builds a new process or solution for a Builder, the Agent asks a few rounds of these questions: what starts the work, what finishes it, the systems involved, who decides and what to do with exceptions. [Use the Agent](https://docs.lleverage.ai/run-operations/agent/getting-started)

### Improvements

* **GPT-6.3 Astra for the Agent.** OpenAI's GPT-6.3 Astra is in the Agent's model picker and the prompt editor's model list. [AI models](https://docs.lleverage.ai/administer-and-govern/control/ai-models)
* **Exports download by themselves.** **Export as XLSX** on a data table downloads the file as soon as it's ready, and the dialog scrolls to show the export's progress. [Tables](https://docs.lleverage.ai/build-and-improve/intelligence/tables)
* **Why a table can't be edited.** A disabled button on a table says why: "This table is in Read-only mode" or "This workspace is archived".
* **Chats and pages open faster.** Agent chats load with less than half the data they used to, custom pages open without a loading flash, and switching chats no longer flashes "Loading earlier messages".
* **A scheduled run that skips its email fails.** A scheduled Agent run that did its work but couldn't send the email, message or file it was asked to is recorded as failed, so someone is told.
* **More.** The page pane closes at once. Navigation rows are spaced more evenly, sections start open, and the workspace mark is a round letter. Pages have even gaps between their blocks. The Sign out icon is clearer. The Agent no longer puts a trailing question in bold.

### Fixes

* Quoted searches in a Search Web step return results again, and a search that still comes back empty is retried once without the quotes.
* SharePoint sites with a path in their address work.
* Dynamics 365 Finance & Operations sales orders are created in the right company, and batch writes are saved.
* A sub-agent's card stops spinning once its work is done.
* Links between pages keep their full path.
{% endupdate %}
