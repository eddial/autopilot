# Feature Drop · Week 49: chapter specs

Theme: more room to work, new charts and fewer clicks. Six chapters, canvas style, 1440 × 1440.
Window: merged Thu 26 Nov – Sun 29 Nov 2026, live in production (app, agent-service, workflow-service, session-service, channels-service and data-service at 76c2613, deployed 30 Nov 08:22–08:32 UTC).
Footer: "Feature Drop · Week 49". `CHAPTER({ n, total: 6, module, footerLeft: "Feature Drop · Week 49", title, line })`.

People: Eva Visser (EV), Tom de Groot (TG), Mila Jansen (MJ). Project "Order intake".
Data: orders, POs, Exact Online; Van Dijk Metaal, Kuipers Hout, Smit Elektro, Bakker Installatietechniek, Brouwer Verpakking, De Vries Bouw; euro amounts.

Shell (`app.js`, `app.css`, `fa-icons.js`), taken from Week 48 and read again at 76c2613:
- Navigation: "Ask AI" reads "New Agent Session" (#11745); "New Page" and the other labels are in Title Case (LLE-20582); a pin's count is a small grey number, no pill (LLE-20580); the Tables pin reads "Tables".
- A page's title bar shows just its title (#11745): `APP.header` draws the last part of the trail only.
- New shared pieces in `app.css`: the toast (`ui/toast.tsx`: bottom right, 380px, an orange bar that runs down over 5s), the context menu, the full-width button, a tooltip.
- `parts/details.css`: the chat's Details buttons and pop-out (#11745), and the presented file card.

## Chapters

| # | File | Module | Title | Source PRs |
| --- | --- | --- | --- | --- |
| 1 | `ch1-charts.html` | Pages | Ask the Agent for a funnel / *or a doughnut.* | #11340 |
| 2 | `ch2-context.html` | Agent | What a chat made and used, / *at the top of the chat.* | #11745, #11747 |
| 3 | `ch3-save.html` | Agent | Save a file to Workspace Files / *in one click.* | #11677, #11755 |
| 4 | `ch4-width.html` | Requests | Give a request / *the full width.* | #11662, #11680 |
| 5 | `ch5-undo.html` | Requests | Undo a request / *you marked as completed.* | #11702 |
| 6 | `ch6-configure.html` | Navigation | Pin any page to the sidebar / *from Configure.* | #11745, #11751 |

Chapter 1 shows the widgets in the chat, where the app draws a live widget after the Agent creates it. The doughnut counts orders, not euros, so its total reads as a plain number.
Chapter 2 has a file open beside the chat so the zoom can end on the chat's own edges.
Chapters 4 and 6 have no zoom: the change is the width of the whole pane (4), and no frame on Configure ends between cards (6).

Also new (card 2): drag line items taller (#11684) · make a section from the sidebar (#11745, #11699) · one toolbar on every list (#11745) · widget controls on hover (#11776) · table views in one menu (#11740) · Gemini 4 for the Agent (#11721).

Not confirmed from the code:
- Chapter 1: the step label. `tool-meta.ts` has no entry for the live widget tools, so the chapter shows the derived "Lleverage Create Live Widget"; the agent service may send its own label.
- Chapter 2: the file card's subtitle for a PDF ("Document / PDF") is from the component; the pop-out's exact place under the button is the popover's default (4px, right-aligned).
- Chapter 3: the Save to Data Table button's icon in the file panel's header (kept from Week 48).
- Chapter 4: how a request opened from Needs me lays out its first card (the asked-of row, heading, description, line items, buttons) is assembled from the element components, not from one screen.
- Chapter 5: the tooltip on the row's action reads "Archive Request" in the code while the toast says "Request marked as completed"; the chapter shows no tooltip.
- Chapter 6: whether `agent-memory` and `channels` are on for customers. Channels is shown (Week 46 and 47 showed it), Memory is not.

Left out and placement: see `SHORTLIST.md`.
