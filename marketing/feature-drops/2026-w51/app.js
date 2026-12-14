// App shell pieces shared by the clips, mirroring apps/app components.
const APP = (() => {
  // LleverageLoader: 7x7 grid, cell 6 units, lit rect 4x5 (components/lleverage-loader.tsx).
  const MARK = [".-----.", "-##-##-", "-#-#-#-", "--###--", "-#-#-#-", "-##-##-", ".-----."];
  const cells = [];
  MARK.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch === ".") return;
    cells.push({ r, c, on: ch === "#", dist: Math.max(Math.abs(r - 3), Math.abs(c - 3)), ang: Math.atan2(r - 3, c - 3) });
  }));
  function loader(size = 20) {
    const rects = cells.map((k) => `<rect class="off" x="${k.c * 6 + 1}" y="${k.r * 6 + 0.5}" width="4" height="5"/>`
      + (k.on ? `<rect class="on" data-i="${cells.indexOf(k)}" x="${k.c * 6 + 1}" y="${k.r * 6 + 0.5}" width="4" height="5"/>` : "")).join("");
    return `<svg class="loader" width="${size}" height="${size}" viewBox="0 0 42 42" shape-rendering="crispEdges">${rects}</svg>`;
  }
  // Drive every loader in el for time t. mode: static | ring | connecting | listening | user | agent | working.
  function drive(el, mode, t) {
    el.querySelectorAll("rect.on").forEach((r) => {
      const k = cells[+r.dataset.i];
      const inner = k.dist <= 1;
      let o = 1;
      const wave = (x, period) => 0.5 + 0.5 * Math.cos((2 * Math.PI * x) / period);
      if (mode === "ring") o = 0.35 + 0.65 * wave(t - k.dist * 0.15, 1.6);
      else if (mode === "connecting") o = 0.2 + 0.8 * wave(t - k.dist * 0.15, 1);
      else if (mode === "listening") o = 0.75 + 0.25 * wave(t, 3);
      else if (mode === "user") o = inner ? 0.25 + 0.75 * wave(t, 0.9) : 0.75 + 0.25 * wave(t, 3);
      else if (mode === "agent") o = inner ? 1 : 0.3 + 0.7 * wave(t - (k.ang + Math.PI) / (2 * Math.PI) * 0.9, 0.9);
      else if (mode === "working") { const d = Math.cos(k.ang - (2 * Math.PI * t) / 1.4); o = 0.2 + 0.8 * Math.pow(Math.max(0, d), 3); }
      r.style.opacity = o;
    });
  }
  // Week 50 (3aa9377, LLE-20658 organisation navigation #12655, live 10 Dec 2026): one sidebar for the organisation,
  // a top bar and one shared page header. Read from navigation/platform/components (sidebar-nav.tsx, sidebar-top-row.tsx,
  // platform-nav-links.tsx, workspace-nav.tsx, organisation-workspaces.tsx, pinned-pages-section.tsx,
  // organisation-foot.tsx, context-bar.tsx), ui/nav-item.tsx, ui/nav-section-label.tsx, ui/nav-divider.tsx,
  // ui/toggle.tsx, ui/switcher.tsx, ui/top-bar.tsx, ui/breadcrumb.tsx and the dashboard layout.
  //
  // APP.sidebar(active, workspace = "Order intake", o) → `<aside class="sb">`, 252px on bg-nav-surface, 1px right border:
  //  · top row (sidebar-top-row.tsx, px-2 pt-3): the organisation switcher (ui/switcher size "org": 20px initials
  //    avatar, the name 15/600, a 10px chevron), then 24px quiet buttons: the Configure cog (configure-nav.tsx: it slides
  //    the sidebar across to Configure; held while open), the bell, Help (one menu, #11922) and collapse. Open, the
  //    footer's buttons sit here, so there is no account row (sidebar-nav.tsx).
  //  · Workspaces (workspace-nav.tsx): the small "Workspaces" heading with its search button, then every workspace in
  //    the organisation order (#12790): a 16px letter mark (ui/workspace-mark.tsx) and the name. On hover the mark
  //    turns into a chevron and three actions show on the right: Focus (piArrowUpRight), New page (piPlus) and the •••
  //    menu, which right-click opens too. The current workspace is open: its pages indented 12px (ui/nav-tree.tsx),
  //    loose pages first, then its sections (#12781: NavSectionLabel in the name's colour, a chevron while closed).
  //  · Tasks and chats (organisation-foot.tsx) from every workspace, under a fold line (ui/nav-divider.tsx): a joined
  //    Toggle on the tinted surface (#12800: Needs me · Chats with counts, Completed icon-only) and Search, then the
  //    rows: a title and one mark (running: the loader; waiting on you: yellow dot; new: orange dot; pinned: the pin,
  //    #12772). The list takes what the pages leave, at least min(400px, app height - 380px).
  //  · New Chat (OrganisationNewSession): a raised white button over the full width, under a line.
  // active: a page label or a row title. o: {
  //   org: organisation name ("Verbeek"), workspaces: names in order (current one open),
  //   pages: [[label, icon, count?], ...] loose pages of the current workspace, sections: [{ name, open, pages }],
  //   tab: "needs" | "chats" | "done" (the store's default is Needs me; it remembers the last one), rows: [[title,
  //   { dot: "new" | "wait", pin, running }], ...], counts: { needs, chats }, configure: true (cog held),
  //   hover: a workspace name to draw hovered (chevron and actions), peeks: { name: { pages, sections } } other
//   workspaces drawn open (WorkspacePeek: an owner can look into any workspace that isn't restricted; its pages
//   open that workspace) }.
  // Ids kept for the Week 49 chapters: #sb-compass is the cog, #sb-rows the row list, #sb-newpage an empty marker
  // after the current workspace's loose pages (the sidebar has no New Page row any more), .atab[data-tab] the tabs.
  const PAGES = [["Overview", "piBoard"], ["Requests", "piInbox", 3], ["Order desk", "piFile"]];
  const SECTIONS = [{ name: "Automation", open: true, pages: [["Workflows", "piWorkflow"], ["Tables", "piTable"]] }];
  const CHATS = [["Kuipers Hout delivery date", { dot: "new" }], ["Invoices waiting on a PO", {}], ["Weekly order report", { pin: true }],
    ["Smit Elektro order", {}], ["Price check Van Dijk Metaal", { running: true }], ["Daily open orders", {}], ["Returns from Brouwer Verpakking", {}]];
  const initials = (s) => s.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  function sidebar(active, workspace = "Order intake", o = {}) {
    const org = o.org || "Verbeek", spaces = o.workspaces || [workspace, "Finance", "Purchasing"];
    const pages = o.pins || o.pages || PAGES, sections = o.sections || (o.pins ? [] : SECTIONS);
    const tab = { "needs-me": "needs" }[o.tab] || o.tab || "chats";
    const rows = o.rows || CHATS, counts = { needs: 3, chats: 14, ...o.counts };
    const ico = (name) => (PI[name] || FA[name] || FA2PI[name] ? fa(name) : pi("piFile"));
    const item = ([label, icon, count], cur = true) => `<div class="nav${cur && label === active ? " on" : ""}" data-pin="${label}"><span class="ib">${ico(icon)}</span><span class="t">${label}</span>${count ? `<span class="cnt">${count}</span>` : ""}</div>`;
    const section = (s, cur = true) => `<div class="nsec${s.open ? " open" : ""}" data-section="${s.name}"><div class="nsl def"><span class="lb">${s.name}<i class="chev">${pi(s.open ? "piChevronUp" : "piChevron")}</i></span></div>`
      + (s.open ? `<div class="ntree">${s.pages.map((x) => item(x, cur)).join("")}</div>` : "") + `</div>`;
    // Week 51 (75dcbda, #12877 #12903 #12908): the disclosure chevron sits left of the row pill, always visible (20px,
    // 10px icon, no fill; right while folded, down while open, left while focused). The mark stays a 16px circle. On
    // hover only New page (+) and ••• show. Focused (o.focus = name): only that workspace, its row at the top with the
    // chevron pointing back and its actions showing; the heading and the other workspaces fold away.
    const space = (name) => {
      const cur = name === workspace, pk = !cur && o.peeks && o.peeks[name], open = cur ? o.curOpen !== false : !!pk;
      const foc = o.focus === name;
      return `<div class="ws${cur ? " cur" : ""}${open ? " open" : ""}${foc ? " foc" : ""}${o.hover === name ? " hov" : ""}" data-ws="${name}">
        <div class="wsl"><span class="wdis">${pi("piChevron")}</span><div class="nav wsrow"><span class="ib"><i class="wmark">${name.trim()[0].toUpperCase()}</i></span><span class="t">${name}</span>
          <span class="wacts"><i>${pi("piPlus")}</i><i class="el">${pi("piEllipsis")}</i></span></div></div>`
        + (cur ? `<div class="ws-pages"><div class="ntree">${pages.map((x) => item(x)).join("")}<i id="sb-newpage" hidden></i>${sections.map((x) => section(x)).join("")}</div></div>`
          : pk ? `<div class="ws-pages"><div class="ntree">${(pk.pages || []).map((x) => item(x, false)).join("")}${(pk.sections || []).map((x) => section(x, false)).join("")}</div></div>` : "") + `</div>`;
    };
    const mark = (f) => (f.running ? `<span class="rmk">${loader(12)}</span>` : f.dot ? `<i class="rd ${f.dot}"></i>` : f.pin ? `<i class="ri">${pi("piPin")}</i>` : "");
    const row = ([title, f = {}]) => `<div class="arow${title === active ? " on" : ""}" data-row="${title}"><span class="t">${title}</span><span class="tr">${mark(f)}</span></div>`;
    const tb = (k, icon, label) => `<span class="atab${k === tab ? " on" : ""}" data-tab="${k}" title="${label}">${pi(icon)}${k === "done" ? "" : `<b>${counts[k]}</b>`}</span>`;
    return `<aside class="sb">
      <div class="sb-top"><span class="sb-org"><i class="oav">${initials(org)}</i><span class="lbl">${org}</span>${pi("piChevron")}</span>
        <span class="sb-acts"><span class="ib24${o.configure ? " held" : ""}" id="sb-compass" title="Configure">${pi("piGear")}</span><span class="ib24 i14">${pi("piBell")}</span><span class="ib24 i14">${pi("piLifeRaft")}</span><span class="ib24 i14">${pi("piSidebarLeft")}</span></span></div>
      <div class="sb-col">
        <div class="sb-pages"><div class="sb-pc${o.focus ? " focus" : ""}">
          <div class="nsl sm wsh"><span class="lb">Workspaces</span><span class="acts"><span class="ib24">${pi("piSearch")}</span></span></div>
          <section class="wss">${spaces.map(space).join("")}</section>
        </div></div>
        <div class="sb-list"><div class="ndiv"></div>
          <div class="atabs"><span class="tgl">${tb("needs", "piStamp", "Needs me")}${tb("chats", "piComment", "Chats")}${tb("done", "piCheckCircle", "Completed")}</span><span class="ib32 asearch">${pi("piSearch")}</span></div>
          <div class="arows" id="sb-rows">${rows.map(row).join("")}</div></div>
      </div>
      <div class="sb-new"><span class="btn raised" id="sb-new">${pi("piComment")}New Chat</span></div>
    </aside>`;
  }
  // APP.topbar(crumbs, o) → `<header class="tbar">` (context-bar.tsx in ui/top-bar.tsx variant "header": 52px, bg-card,
  // pl-2.5 pr-3, gap 8). Left: Ask (outline, piComment, opens the agent pane; hidden while it is open), back and
  // forward (page-history.tsx, quiet 32px arrows), then the breadcrumb: Home (24px piHome), "/" and the crumbs; the
  // workspace is a grey crumb (switcher variant "crumb"), the last is the page with its icon in the ink colour. Right:
  // the page's own buttons (o.actions, HTML), and Close page (piX) while the agent pane is beside it (o.close).
  // crumbs: ["Order intake", "Overview"] or [..., { label, icon }]. o: { ask = true, back = true, forward = false,
  // icon (the last crumb's, default piFile), actions, close }.
  function topbar(crumbs, o = {}) {
    const last = crumbs.length - 1;
    const crumb = (c, i) => {
      const { label, icon } = typeof c === "string" ? { label: c } : c;
      return `<li class="sep">/</li>` + (i === last ? `<li class="crb cur">${pi(icon || o.icon || "piFile")}<span>${label}</span></li>` : `<li class="crb">${label}</li>`);
    };
    return `<header class="tbar" id="tbar"><div class="tl">`
      + (o.ask === false ? "" : `<span class="btn out" id="askb">${pi("piComment")}Ask</span>`)
      + `<span class="hist"><span class="ib32${o.back === false ? " off" : ""}">${pi("piArrow")}</span><span class="ib32${o.forward ? "" : " off"}">${pi("piArrowRight")}</span></span>`
      + `<ol class="crumbs"><li class="home ib24">${pi("piHome")}</li>${crumbs.map(crumb).join("")}</ol></div>`
      + `<div class="tr">${o.actions || ""}${o.close ? `<span class="ib32" id="closeb">${pi("piX")}</span>` : ""}</div></header>`;
  }
  // The shared page header (context-bar.tsx PageHeaderHost): in the page's scroll, gutter px 64 (--page-gutter, Medium),
  // pt 16 pb 12, a 36px row with the title (Text "display": 24/32 600, -0.02em). The chat page has none.
  function header(trail) {
    const title = Array.isArray(trail) ? trail[trail.length - 1] : trail;
    return `<div class="phd" id="phd"><div class="phr"><h1>${title}</h1></div></div>`;
  }
  // A custom page (custom-page-view.tsx via page-title-bar.tsx): the title goes in the shared header, its buttons to the
  // top bar's right (o.share: outline "Share"; o.menu: quiet ••• "Page options"). APP.pagebar returns the header;
  // APP.pageActions(o) the buttons for APP.topbar's o.actions.
  function pageActions(o = {}) {
    return (o.share === false ? "" : `<span class="btn out" id="shareb">Share</span>`) + (o.menu === false ? "" : `<span class="ib32 q">${pi("piEllipsis")}</span>`);
  }
  function pagebar(name) { return header([name]); }
  const LOGO_SVG = `<svg viewBox="0 0 54 54"><path fill-rule="evenodd" clip-rule="evenodd" d="M32.1199 0C39.6152 0 43.3629 0 46.2257 1.45857C48.7439 2.74167 50.7915 4.78926 52.0746 7.30749C53.5333 10.1703 53.5332 13.918 53.5332 21.4133V32.1199C53.5332 39.6152 53.5333 43.3629 52.0746 46.2257C50.7915 48.7439 48.7439 50.7915 46.2257 52.0746C43.3629 53.5333 39.6152 53.5332 32.1199 53.5332H21.4133C13.918 53.5332 10.1703 53.5333 7.30749 52.0746C4.78926 50.7915 2.74167 48.7439 1.45857 46.2257C0 43.3629 0 39.6152 0 32.1199L0 21.4133C0 13.918 0 10.1703 1.45857 7.30749C2.74167 4.78926 4.78926 2.74167 7.30749 1.45857C10.1703 0 13.918 0 21.4133 0L32.1199 0ZM27.0667 11.4545C26.2351 10.0143 24.3934 9.52078 22.9531 10.3523L20.6351 11.6906C19.1949 12.5221 18.7014 14.3639 19.5328 15.8041L34.5976 41.8639C35.4291 43.3042 37.2709 43.7977 38.7111 42.9662L41.0292 41.6279C42.4694 40.7963 42.963 38.9546 42.1315 37.5143L27.0667 11.4545ZM21.619 27.5806C20.7875 26.1404 18.9457 25.6468 17.5055 26.4783L15.1874 27.8166C13.7472 28.6481 13.2537 30.4899 14.0851 31.9301L19.8536 41.9214C20.6851 43.3616 22.5268 43.8551 23.9671 43.0237L26.2851 41.6853C27.7253 40.8538 28.2189 39.012 27.3874 37.5718L21.619 27.5806Z"/></svg>`;
  return { loader, drive, sidebar, topbar, header, pagebar, pageActions, logo: () => LOGO_SVG };
})();
// Exact Online logo, 128px PNG, for tool steps that act in Exact Online.
APP.EXACT = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAALVBMVEX////hFB3gAADlTFDzqaz97/DnWF3kJC72uLr0wsP619nkNTvvkZTpdXfviYxRQlBxAAAB8UlEQVR4nO2aCW7DIBBFMQaDWXz/49aRolZVBhvDZ1DVeQfIfwYCw6KUIAiCIAiCIAjC38beMyg5eJOOnLdbMtzA2pBW/Wa5Q69ogT3HitwfNqyAicuTdLCAPdzDdKyA3Z7HIwXM08YHC6SmeJzA0ZiPEmj9fpSAac7HCNjmeJBA8wAACYQ4uQXaRyBGwPbkIwTyhYC+pX85Dq4YvsT0zV6iuwF8qW1z6P7tKsge0KvnST+H4Erlb0xffxLIfLZ4ehJw/SOrno1oAb72PyEagLMDVPgU0AenAFEJuFG7LRL/KQDf61zyWQpow5lPzYNsc2BJIK51RIQpORFXAukrS81D/0ogzO6CnoJYBOYLIFZtEZgu0DUVQwR6ZkIRgBTPRD1wvyN+M0rgMJUg8ufXhERZzlsVExuTZbaA5i2LiQMa1r0huTvm3J2Tx8Tge6BrqFGoOQ2oI5pF428DixRuimJiM9ip/LMRognD7mV/YYsnpXHdckrJX7LPPit2/Wsi9T+oJwIW5Z4LE4hA8bycS+ByFLAI9NyaQQSUb+8EjEDHzSVIwDYPA5CAsq13dyiB1/uByQLKN71gAAqcU2KDAlRA7ebxMxaswGswupr3S+METoLJa6x6RjVI4MSG3R/vh2TRXTJGQBAEQRAEQRAEAcgXbjMbwSIdiogAAAAASUVORK5CYII=";
// lucide-react glyphs the agent chat uses (agent-chat-input.tsx, waiting-messages.tsx, chat-message.tsx).
Object.assign(LU, {
  listPlus: '<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',
  cornerDownRight: '<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>',
  arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  squareFill: '<rect width="14" height="14" x="5" y="5" rx="2" fill="currentColor"/>',
});
// Week 48: the file panel's header (artefacts/artefact-panel.tsx) and the stopped note (lucide).
Object.assign(LU, {
  messageSquarePlus: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v6"/><path d="M9 10h6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  table2: '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
});
