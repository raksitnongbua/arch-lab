# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **A tenth notation: the decomposition tree.** `archlab 1.0 tree` draws what
  breaks down into what, to whatever depth you nested — a test plan, a work
  breakdown, an ownership tree, a taxonomy. Two things separate it from the
  nine: depth is unbounded where every existing container stops at a fixed
  level (C4 at four, the data dictionary at two), and a `columns` line declares
  leaf headers that align across the whole document, so a four-deep item and a
  two-deep one put their prose under the same heading. A `levels` line names
  the depth columns. Containment is nesting and nothing else: there is no edge
  keyword, because a set of node-to-node edges is the flowchart arch-lab
  already has.
- **The tree canvas.** Press any box, cell or connector to light what it is
  part of and everything under it; the rest dims. Zoom and fit use the same
  control every other canvas mounts. No Mermaid dialect is accepted: Mermaid
  `mindmap` is a tree, but it carries no ids and no columns, so the conversion
  could only ever go one way and that import is not built — the pane says so
  rather than offering a button that does nothing.
- **`choose_notation` over MCP.** Which of the ten notations answers a request:
  the question each one asks, the header line it opens with, the validator to
  check it, and the fact that settles the pairs readers confuse. It does not
  rank — the server has one sentence and the agent has the conversation behind
  it, so a confident wrong ranking would be worse than none.
- **`validate_tree` and `format_tree`.** The validator reports what a parse
  cannot see: a branch with one child, a leaf filling none of the columns the
  document promised, depths left unnamed when others are named, and one branch
  far deeper than its siblings.

### Fixed

- **The MCP handshake named nine notations after the tenth shipped.** The list
  is now derived from the same table the count already came from.
- **The playground's help link no longer sends five notations to the C4
  grammar.** Flowchart, use-case, ER, dictionary and tree documents now link to
  their own worked examples, and the link says so.
- **The playground says what it does before anything else.** Its intro opens
  with "Write a diagram as text and it renders here as you type", the tour
  describes where the text pane is on a phone as well as on a wide screen, and
  the canvas strip reads "Drawn from the text" where it used to say "Diagram".
- **Explanatory sentences in the playground's menus are easier to read.** The
  sample, zoom, layout and theme menus no longer set full sentences in 11px
  type.
- **Zooming far into an ER diagram or a data dictionary no longer hides the
  zoom controls.** Past the height of the pane, the zoom pill and the
  Share/Export row slid below the visible canvas; the drawing now scrolls
  inside the pane instead.
- **The sample diagrams menu closes when you click or tab away from it**, or
  press Escape, like the playground's other menus. It used to stay open until
  you picked a sample or pressed its button again.
- **The MCP endpoint answers malformed JSON and HEAD requests immediately
  instead of hanging until the timeout.** A POST with an invalid body now gets
  the standard JSON-RPC `-32700` parse error with a 400, and a HEAD request
  gets a 405, where both used to get no response at all.

- **`direction=fit` — let the diagram choose its own shape.** A third value
  beside `tb` and `lr`, on a diagram's line or in the file header. It names no
  direction: the diagram is laid out top-down, left-to-right, and top-down
  wrapped into columns, and whichever comes out nearest the shape of a screen
  is the one kept. Use it when the shape matters more than the reading
  direction — where the flow has a direction a reader is meant to follow, keep
  writing `tb` or `lr`. Across the bundled diagrams it more than halves the
  worst mismatches without adding a single crossing.

### Changed

- **The playground's canvas and format notes moved into a dialog.** "What you
  can do on the canvas, and how the formats relate" no longer takes a row
  above the diagram; open it from **How it works** at the end of the intro.
- **Letting the layout place the elements now produces a diagram at least as
  readable as a hand-arranged one.** Where a relationship has to travel past
  rows it does not belong to, those rows now leave a lane open for it, so the
  layout no longer parks an element squarely on a line. Measured across every
  C4 diagram bundled with the repo, arranging scores no more crossings than
  the author's own placement on any of them, and draws no relationship through
  an element at all. **A diagram whose text omits coordinates will open in
  different positions than before** — it is laid out by these rules, not by
  the ones it was written under. Nothing about the format changed and no file
  needs editing; documents that carry their own coordinates are untouched.

### Fixed

- **The MCP tool arguments now describe what the tools actually accept.** The
  sentence an agent reads before calling was typed twice, once in the
  catalogue the `/mcp` page renders and once in the server's schema, and the
  two had drifted apart: the timeline argument said its Mermaid conversion ran
  "both ways, unlike gantt" when both kinds convert both ways, the gantt one
  said Mermaid was read-only when it is not, and `convert_model`'s
  `diagram_id` promised it would default to the root on a model where the tool
  in fact stops and asks which diagram you mean. `create_share_link` still
  advertised C4 models and sequence diagrams alone; it has accepted all nine
  notations for some time. The wording is now written once and `check:mcp`
  fails if the two copies ever differ again.
- **The footer no longer says only C4 ships.** Every page carried "C4 today;
  more diagram types planned" a screen below a page listing nine notations.
- **The playground tour no longer points at buttons that were removed.** It
  told you to press "Edit" and "Lock"; the control has been an icon-only
  padlock with a Read-only / Editable chip since the labels came off.
- **`/validate` and `/syntax` no longer repeat the site name in their browser
  tab and search titles.** Both titles ended in "arch-lab" and the site-wide
  template appended it again.
- **A relationship no longer runs through an element when a clear lane
  exists.** The route picked its lane by looking only at the long middle
  stretch and ignoring the two runs that reach it — so it settled on the first
  lane whose middle happened to be clear while the rest of the line went
  through a box, and skipped past better lanes further out.
- **A relationship no longer runs through an element it has nothing to do
  with** — where it can be avoided. The long middle stretch of a connector
  now picks a lane clear of the elements it passes. What it cannot move is
  either end, so a connector whose final approach into an element crosses
  something still does; that needs the line to enter by a different side and
  is not done here.
- **A relationship's label stays on the line it names, or points back to
  it.** A chip now slides along its own connector looking for a clear stretch
  before it moves away from the line at all. When the line is shorter than
  the label — which is common between two elements sitting close together —
  the chip moves off as before and a faint dotted leader ties it back, so it
  is always clear which relationship a label belongs to.
- **A boundary is no longer drawn lopsided.** A frame gave up the padding on
  one of its sides to any element that happened to sit past it on that axis,
  even one far away in the other direction and unable to touch it — so a
  frame could have three sides padded and the fourth flush against its
  contents.

### Added

- **Dragging an element snaps it into line.** Move an element near an
  alignment and it settles onto it, with a hairline showing what it lined up
  with — the edges and centres of the elements around it, and, more usefully,
  the position that makes one of its own relationships draw as a single
  straight line instead of a run-jog-run. Hold `Alt` while dragging to place
  an element freely. The stop that straightens a relationship is measured
  where the line actually leaves the element, not at the element's centre:
  those are different points whenever several relationships share a side, and
  lining the centres up would leave the line just as bent.

### Changed

- **C4 connectors are drawn with right angles instead of curves.** A
  relationship leaves its element, runs straight, and turns a rounded corner
  where it has to — the same treatment the flowchart, ER and gantt canvases
  have always used, so a C4 diagram now reads in the same visual language as
  the rest of them. Every existing document draws the same relationships
  between the same elements; what moved is the shape of the line between
  them, on screen, in every SVG and PNG export, and at `/api/render`. A
  diagram in an old deck will not match a freshly exported one.
- **A second relationship between the same pair separates along its whole
  length**, rather than only at its ends. The two lines used to fan apart at
  the elements and meet again in the middle.
- **A relationship's label follows the line it names.** Its position used to
  be measured against the straight line between the two elements, which was
  close enough for a gentle curve and wrong for a corner — a chip could sit
  on the far side of the turn from the line it belonged to.

### Fixed

- **A relationship between two elements of different sizes no longer draws a
  tiny kink.** Centre-aligned elements of different widths have their
  connection points a few units apart — a person is narrower than a system —
  and a right-angled line drew that as a run, a jog and another run. It now
  closes gaps of up to 12 units by meeting in the middle, which is invisible,
  instead of drawing a step that reads as a rendering fault. Eight
  relationships across the bundled examples had one, including the document
  the page opens with. A wider misalignment is still drawn as it is: it is
  real, and it is the author's to fix — by dragging, which now snaps.
- **An element on a bundled example page showed no coordinates and no way to
  release them.** Every element in one of those models states its own
  position — the format requires it — but the fact was being lost on the way
  from the server to the browser, so the detail panel on `/live/atlas-shop`,
  `/live/order-shop` and `/live/shopflow` stayed silent about it. It also put
  an error in the browser console on every visit.
- **A relationship line can be reworded.** Clicking one opened its detail
  panel with nothing to edit in it; the verb on the join — the `: places` in
  `customer ||--o{ order : places` — is editable there now. The cardinalities
  and the identifying/non-identifying kind stay read-only on purpose: each
  restates what the schema allows rather than what the diagram says about it.
- **The dictionary's title editor opened in the wrong place, and its Apply
  button did nothing.** The form was centred on the title's own line of text
  instead of anchored to the band it edits, so it opened in the canvas's top
  margin — and because SVG has no z-index and the title was painted first, the
  first section's hover strip lay over the form's buttons and swallowed the
  click that commits the edit.
- **The use-case title editor was much bigger than the heading it replaces.**
  It was sized from a fixed constant that ignored the heading the layout had
  already measured.
- **Clicking the background leaves focus mode on the ER canvas.** The press was
  being retargeted away from the diagram, so only Escape worked. On the
  use-case canvas a cancelled gesture left a flag set that swallowed the _next_
  background click.
- **Pressing Apply leaves focus mode on the ER and use-case canvases**, so a
  finished edit no longer strands you in a dimmed diagram. The other three
  canvases keep their panel open on Apply, which is a deliberate difference —
  the cost is that a wording edit there is one per selection.
- **Typing in a heading or detail form no longer pans the canvas underneath
  it**, and no longer clears the selection you were editing.
- **Retyping an element's wording no longer discards what the edit could not
  name.** An ER entity or a flowchart step carrying a hand-written `!` field
  from a newer format version lost that line when its label was edited, and a
  flowchart step you had dragged lost its position.

### Fixed

- **A floating panel now closes when you click the diagram behind it.** Export
  menus, the Share panel, the paths pill, the node context menu, the
  breadcrumb overflow and the theme and navigation menus all listened for the
  dismissing press on the bubble phase — and the C4 canvas stops that press to
  begin its pan, so clicking empty canvas panned the diagram and left the menu
  open. Every one of them now hears it.

### Added

- **Copy markdown, in the Share panel.** One press puts
  `[![title](image)](share link)` on your clipboard — an image of the diagram
  for a README, a ticket or a Notion page, wrapped in a link back to the live
  one. The image is drawn in the theme and icon style you were looking at.
  Every notation offers it; a model that ships with the app does not, because
  its share link is the page address and there is no payload to draw from.
- **The Export menu is one screen shorter.** Its three axes — Framing,
  Sharpness, Smoothness — are one compact list rather than three stacked
  fields, so Framing stops truncating its own longest option, and the
  paragraph explaining which axis touches which format folds into a
  disclosure. The scope note above them is one line naming the diagram
  instead of three restating the control above it.
- **The Share panel is one screen shorter.** The link, its length, the two
  choices and the buttons; Copy link is the one filled button and the rest are
  quiet beside it. The paragraphs that used to stand above them — what a share
  link is, what Copy markdown costs, who can read a link — are one disclosure
  at the foot. The two sentences that change what you should do next stay on
  screen: a link too long for plain-text email, and a Copy markdown that will
  not press.
- **Choose the frame a C4 export is drawn in.** A Framing select in the
  Export menu, applied to every format it offers — Copy PNG, the SVG and PNG
  downloads, the GIF and the archives. **Fit** is the frame every export had
  before and stays the default; **Trim** takes the margin down to a hairline;
  **16:9**, **4:3** and **1:1** letterbox the drawing onto the theme's own
  sheet — not just its canvas colour: the `blueprint` ruling, the `paper`
  grain and the `glass` sheen run right to the edge of the wider frame, so a
  slide no longer puts a white band around a dark diagram, and a blueprint
  does not stop being ruled where the drawing stops.
  **Copy markdown offers the same choice**, as a `frame` control sitting
  against the button itself in the Share panel — so a README picture can be
  letterboxed without hand-editing the URL — and a render URL takes it
  directly as `&f=16x9` (or `trim`, `4x3`, `1x1`). The ratios work for all nine notations; `trim` reaches C4
  only, because the other eight bake their margins into layout rather than
  into a margin.
- **A diagram can be an image at a URL.** `/api/render?m=…` draws a document
  on the server and answers with SVG, so a diagram can sit in a README, a
  Notion page or a ticket looking the way arch-lab draws it — themes, role
  colours and stack icons included — rather than the way whatever tool the page
  belongs to would draw it. **All nine notations render**, in any of the nine
  themes — sequence diagrams included, which needed a second renderer written
  from the model rather than from the canvas the download clones.
- **A server-drawn image keeps the author's `tagcolor`.** A tag fill is the
  author's hue at the theme's own pinned lightness, so the same colour lands
  legibly on `light` and on `blueprint`; the border stays the colour that was
  written. A colour the grammar accepts but the app itself never writes — a
  CSS keyword, say — falls back to the plain role palette rather than failing.
- **A render URL's payload does reach the server**, and that is the one thing
  to know before using one: it travels in the query string, so it is in the
  request log and it travels again every time anybody opens the page holding
  the image. A share link is unchanged — it still carries its model in the `#`
  fragment, which no browser ever sends anywhere — and no render URL is minted
  unless you press Copy markdown. The site's own "nothing is uploaded" wording
  now names this exception everywhere it appears, and the FAQ answers it
  directly.
- **A render URL that cannot be drawn answers with a picture that says why**,
  not a broken image: a truncated payload, an expired link or a document that
  will not parse each come back as a legible card. The status code still tells
  the truth for anything reading it.
- **The use-case, ER and dictionary canvases can be edited by pointing at the
  picture.** Drag a use-case actor or an ER entity and it stays where you put
  it; the position is written into the source text as an `(x,y)` on that
  element's own line, so the change is a one-line diff you can review in a
  pull request rather than hidden editor state. A `pin` beside it keeps those
  coordinates when you hand the rest of the diagram back to the layout, and
  any single element can be released on its own. A dictionary works
  differently on purpose: its columns are measured across the whole document
  so every section shares one grid, and a free coordinate would break the
  alignment that makes the table readable — so a drag there moves a section or
  a field **earlier or later in the reading order**, which the text already
  states.
- **An entity's and an element's own wording can be edited on the canvas.**
  Select an ER entity or a use-case actor and its label, technology, tags and
  details are editable in the panel that already opened to show them — no
  second inspector. Renaming an element's `id` and changing an actor into a use
  case are deliberately not offered: both rewrite lines you never pointed at.
  In a Mermaid pane the fields are refused rather than silently lost, because
  that convention has nowhere to put a description, a `[technology]` or a
  `#tag`.
- **A diagram's title and description can be retyped on the canvas.** Click the
  heading a use-case diagram draws and retype it; a dictionary's title works
  the same way above its table. Clearing the description removes the line
  rather than writing an empty one, and a diagram cannot be left without a
  title, because no `.alab` document parses without one. Seven canvases refuse
  this and say which — the ER canvas because it draws no heading at all.
- **Fixed: retyping a flowchart step's caption no longer un-pins it.** A step
  you had dragged jumped back to where the layout wanted it the moment you
  renamed it, and the position vanished from the source text with nothing
  saying so.
- **Leaving a position out is still the normal case.** Every use-case, ER and
  dictionary file already on disk, and in every share link, parses and lays
  out to exactly the pixel it did before. An element with no `(x,y)` is placed
  by the boundary or the schema as it always was.
- **A hand-placed element grows the frame instead of being cropped.** Put
  something far outside where the layout would have placed it and the picture
  grows to hold it — on the canvas, in the SVG and PNG exports, and in
  fit-to-view, negative coordinates included. A use-case boundary grows around
  a member you drag out of it.
- **A drag moves the drawn shape, never the structure.** An ER entity keeps
  the column its relationships put it in, and which flank a use-case actor
  stands on is still the layout's to choose — so a placed actor's spokes leave
  from that side and can cross the boundary they used to flank, and a
  connector into a placed entity can leave the wrong face. Those are accepted
  costs rather than oversights; the ADR lists them.
- **`pin` on an element that states no position is refused** rather than
  quietly ignored, because it would name coordinates to keep that the text
  does not state.
- **What each canvas can do is now written in one place and quoted
  everywhere.** The home page, `/live`, `/faq` and both `llms*.txt` documents
  assemble their claims from the capability table rather than describing it, so
  a canvas that learns a gesture cannot ship with the pages still saying it
  cannot. The `/faq` answer about dragging was rewritten this way after it was
  found asserting the opposite of what shipped.

  The reasoning, and the costs accepted with it, are in
  [ADR 0003](docs/adr/0003-usecase-and-er-positions.md).

- **The `.alab` skill installs with the skills CLI, and both routes are
  offered.** `npx skills add raksitnongbua/arch-lab --skill alab` is the
  recommended command — it brings a lockfile you can commit, `skills update`
  and `skills remove`, and works for agents other than Claude Code. The old
  `npx degit` command stays beside it for anyone who would rather copy one
  directory and nothing else: no CLI, no telemetry, no symlinks into other
  agents' folders. Both land the same file at the same path.
- **The skill is split so you only pay for the notation you are writing.**
  `SKILL.md` was one 870-line file carrying all five grammars, so an agent
  writing a gantt loaded the C4 node table, the frame rules and the whole
  sequence grammar to reach four hundred tokens about `starts`. The entry file
  is now 138 lines — what every `.alab` document needs whatever its notation,
  plus a table pointing at one grammar file per notation under `reference/`.
  Nothing was cut; the routing is the feature.
- **The skill is findable without reading the MCP page.** It was named on
  exactly one page — the one you reach by having already decided you want the
  server — so an agent reading `llms.txt`, which is the audience that file is
  for, learned only about the connector. Both `llms.txt` and `llms-full.txt`
  now carry the install command and say plainly what the skill can and cannot
  do without the server.

- **Connectors leaving the same element no longer start from the same point.**
  Every connector used to meet its element at the midpoint of the side facing
  the other end, so six relationships leaving one system began at one pixel and
  left as a sheaf — each line correct, and the picture unreadable, because you
  cannot tell which of six you are following back. They now fan along the side,
  ordered by where they are going so the lines do not cross on the way out. An
  element carrying one connector per side is exactly where it always was. The
  SVG and PNG exports fan identically, from the same module the canvas uses.
- **`validate_model` says when a diagram is too big to read once it is shown.**
  A diagram wider than the frame it is put in is not cropped, it is shrunk —
  and its labels shrink with it, so a diagram that reads perfectly at the size
  you drew it can be unreadable in the deck it was drawn for. The review notes
  now name the width to aim for ("keep it under 1422px wide") rather than
  reporting a percentage, and offer the other remedy: split it into an overview
  and the diagram it drills into.
- **A Mermaid import now says what it cost your document, not what it might
  have.** The old note recited the same sentence on every import — boundaries
  become tags, `SystemDb` loses its styling — whether or not your file had
  either. It now itemises what actually happened to yours, including "nothing
  in this document was affected", which is the line that makes the other lines
  worth reading. A `ContainerDb` that kept its shape is no longer reported as
  damaged.
- **`validate_model` says when a diagram is too crowded to present.** Past
  about nine elements or twelve relationships, or when one element has more
  connectors on a side than a reader can separate, the review notes say so and
  name C4's own remedy — give an element a child diagram and let this one show
  the shape. Advice, never an error: a dense diagram is a correct diagram, it
  is just one nobody can present.

- **The MCP validators now hand back the fix, not just the complaint.** A
  `.alab` parse error reported over `/api/mcp` carries the same repair the
  error panel offers as a button — its stable issue code, and the source line
  as it would read once applied, so an agent retyping a line by hand is not
  guessing the indent width. Where the parser cannot prove which rewrite was
  meant, every candidate is listed with that admission rather than one being
  picked. Working on all nine notations: the eight `validate_<kind>` tools
  dropped the fix at the same boundary `validate_model` did.
- **`get_syntax_reference` now teaches gantt charts, timelines and
  lifecycles.** An agent that asked for the grammar before writing a plan
  previously received the C4 reference and no mention of the notation it
  wanted. Flowcharts, use-case diagrams, ER schemas and data dictionaries are
  still taught by `get_example_model` instead, and the tool now says which
  four rather than claiming to cover only two.
- **A third ER example, and a rule that keeps the other three honest.**
  `get_syntax_reference` does not teach the flowchart, use-case, ER or
  dictionary grammar — it points at the bundled examples instead, on the
  argument that one worked document teaches arrows and named rows faster than
  a grammar would. That only holds while the examples spell the whole
  notation, and ER's did not: nothing in them wrote `}|` on the left of a
  line, or `||` or `o|` on the right, so "exactly one" and "zero or one" were
  undiscoverable. **Parcel delivery** writes all three, and a check now proves
  every notation without a syntax section is spelled in full by its own
  examples — read off the parsed model, since `||` appears in every ER example
  already, on the other side of the line.
- **Every notation reports the size of what it just validated.** `validate_model`
  gives each diagram's drawn extent beside its node and edge counts, so an
  agent can tell whether the C4 model it just wrote will fit on a slide.
  `validate_sequence` reported the same numbers under `Fit:`; it is `Size:`
  now, as the other eight already spelled it.

- **The layout direction says what it cannot move, and offers to release it.**
  Dragging an element writes its coordinates into the document, and those
  coordinates beat the layout for that element alone — so on a diagram you had
  arranged by hand, `Top-down` and `Left-right` wrote a line to your file and
  moved nothing. The direction menu now says so before you press it ("3 of 7
  elements are placed by hand and won't move"), and carries a row —
  **Let the layout place them** — that takes those coordinates off every
  element in the layer in one undoable change. Press a direction anyway and
  the menu stays open, its note switching from a caveat to what just happened
  — "Nothing in this layer moved" or "3 of 7 elements … stayed where they
  were" — with that release row still one line below the row you pressed, and
  the same sentence read out to a screen reader. The element panel offers the
  same for one element beside the coordinates it is sitting at, and `pin` on
  an element line now means what it always looked like it meant: kept when the
  rest of the layer is released. The whole-file section is deliberately
  unchanged; nothing relays out diagrams you cannot see.
- **A `.alab` parse error can now be fixed from the error panel.** Where there
  is exactly one correct rewrite the panel offers it as a single button — close
  the string, insert the missing `:`, put the indent on its rung, change a
  Mermaid `-->` into the `->` a flowchart actually spells, quote the reserved
  word the message already told you to quote — and where more than one rewrite
  would parse, it lists up to three and waits for you to pick. Nothing is ever
  applied by guessing: a keyword typo is offered, never taken. The edit goes
  through the pane itself, so your cursor lands on the character that changed
  and Cmd-Z puts it back. `Alt+Enter` takes the single safe fix without
  leaving the keyboard. Working on all three surfaces that report a parse
  error: the playground's source pane, the editor's text pane and `/validate`.
  A misspelled header keyword is offered the keyword it was nearly — write
  `tagcodlor` and the panel offers `tagcolor`, from that document type's own
  closed list rather than a merged one. A header line that arrived with a
  stray indent, which used to read as "indented like a diagram body, but no
  `@` diagram is open above it", offers to put it back at column 1 — and only
  when removing the indent is proved to make the whole document parse. And
  text left over after a complete statement — the `s` on the end of
  `tagcolor write-side "#e0524d"s` — now offers to delete exactly that, named
  in the button so you can see what would go. Deleting your own text is never
  a one-click fix and never swept up by anything: it is always shown and
  always waits for you.
- **A paste that came in with the wrong indentation can be fixed in one
  click.** `.alab` indentation is significant, so text copied out of somewhere
  that had its own — a chat window, a nested code block, a docs page — arrives
  with two or four spaces on every line and refuses to parse. The error named
  one line when every line had moved, and fixing that line just produced the
  same error on the next one. The pane now offers **Remove 2 spaces from every
  line** beside the error, and only when removing them is proved to make the
  document parse — so the button never leaves you with a second failure.
- **A focused element is lit from behind, however you focused it.** Selecting
  an element, grouping several, and stepping through a path's beats all light
  the same soft halo in the theme's own accent, traced on the element's own
  silhouette — so a database glows like a cylinder, not like a box, and "this
  is the one I am showing you" looks the same whichever way you said it. The mark at the edge
  still differs (a selection marches, a group and a beat wear the ring), and
  hover deliberately stays a preview that changes nothing but opacity.
- **A C4 diagram can carry an authored walk through itself.** Write
  `path send "Send email path"` at the end of a diagram, with
  `beat "One sentence"` lines under it and the chain of elements each beat is
  about (`caller -> gateway -> service`), and a reader can step through it —
  with `→`/`←`, or with a presenter's clicker, which sends PageDown and
  PageUp. Everything off the walk recedes, the rest of the walk stays legible
  behind the current step, and the beat's connectors carry the moving light.
  A diagram with no paths looks exactly as it did; one with paths gains a
  single `Paths` control beside the breadcrumb, and the beat's sentence appears
  only while somebody is reading it. Escape leaves the walk before it climbs a
  level, so a story is never interrupted by a jump out of the diagram. A share
  link can name the walk and the beat it opens on (`p=send.2`), so a link can
  arrive on the story rather than on the whole picture. The arrow in a beat
  orders the telling, not the traffic: a hop lights whatever joins those two
  elements in either direction, and `~edge-id` picks one where several do.
  Additive grammar on a beta surface — no existing document, link or route
  changes, and an older arch-lab refuses a `path` line with a parse error
  rather than misreading it. `validate_model` flags a beat that doubles back
  and a walk that jumps with nothing joining it, as review notes rather than
  errors. Boundaries recede along with the elements inside them, the current
  beat's elements are lit from behind (the same light selection uses) so the
  walk reads as a set standing out of the drawing, and the player is the
  same size on every beat so the Next button never moves out from under the
  cursor. The control that offers the walks sits where the player will, at the
  bottom of the canvas — one place for the whole feature, and out of the
  corner that answers "where am I".
- **The layout direction can be set from the canvas, not only in the text.**
  With the padlock open, a small button beside it carries the shape the diagram
  is laid out in — bars stacked for top-down, bars in a row for left-right —
  and opens a short menu: `Top-down` or `Left-right`, under a heading for
  **This layer** or the **Whole file**. The choice in force is ticked rather
  than pressable, and a `Follow file` / `Clear` row appears only where there is
  a setting to remove, so no row in the menu is ever one whose press does
  nothing. Each choice changes **one line** of your document and leaves your
  comments, blank lines and spacing exactly as they were; setting the file's
  direction never rewrites a diagram that has its own.
- **A diagram can be laid out left-to-right, and it will tell you when it
  should be.** `direction lr` as a header line sets it for the whole file;
  `direction=lr` on a `@context`/`@container`/`@component` line sets it for one
  diagram and overrides the file. Under `lr` the layers run along the long axis
  and **a long flow folds into bands**, so a ten-step chain lands near the
  shape of a screen (about 1136&times;640) instead of a column three viewports
  tall (176&times;2040) — and a diagram already wider than it is deep is left
  top-down, because turning that sideways would just make a column of it the
  other way. Only nodes whose position the text omits are affected; a
  hand-written `(x,y)` is honoured whichever way the layout runs. **A document
  that mentions direction nowhere lays out exactly as it always has** — this is
  an authored opt-in, not a change of default. `validate_model` raises a review
  note naming the diagrams that would benefit, with both measured shapes, and
  says so plainly when a diagram's coordinates are hand-placed and a direction
  would not move them. It never edits your document.

### Added

- **The Agent Skill has a page of its own, at `/skill`.** It was a section on
  `/mcp` — which reaches only a reader who has already decided they want a
  server, and the two answer different questions. The page says what one
  install puts in your repository, offers the copy-a-directory command for
  anyone who would rather not run a CLI, and is plain about the one thing a
  skill cannot do: tell you whether what your agent just wrote parses. `/mcp`
  now points at it instead of repeating it.
- **The skill is findable from outside the site.** It is in the sitemap, it has
  its own social card and structured data, it is named in the site description,
  in the home page's feature list and in both `llms*.txt` page listings, and
  `/faq` answers "can I use this without connecting an MCP server?" — the
  question somebody asks instead of the one about MCP, which until now had an
  answer nowhere a search or an assistant could reach.

### Changed

- **Immersive mode keeps the diagram and gets out of the way.** The strip under
  the drawing still carries the title and the way out, but it no longer carries
  Share, Export or the link to go and edit the model elsewhere — those act on
  the document rather than on the view of it, and their menus opened upward
  over the diagram they were opened to act on. What is left is shorter: the row
  loses a fifth of its height, and the title is set at the size of a caption
  rather than a heading. Leaving the mode brings all of it back. Every notation
  makes the same trade, so the strip no longer changes shape when you switch
  what you are drawing. Most visible in an embed — dropped into a Miro board
  the diagram arrives at somebody else's scale, and chrome sized for a full
  browser window was the largest thing on the screen.
- **C4 boundaries are given room, and the elements inside one are kept
  together.** A `frame` carries no coordinates — its rectangle is derived from
  wherever its members landed — and the layout used to place those members
  without knowing they belonged together, so a boundary could be stitched
  around elements sitting on either side of a stranger, and two boundaries
  meeting in one row left their borders thirty-two pixels apart, which reads
  as one shaded mass rather than as two groups. A boundary's members are now
  placed side by side, and a gap is spent wherever two boundaries meet. A
  diagram that uses no frames is laid out exactly where it always was, so
  nothing without them moves.
- **A boundary's border no longer runs through an element that is not inside
  it.** The rule was tested against a stranger's centre point, so an element
  could have half its box inside a boundary it has nothing to do with — and
  because each rectangle is grown to the largest size the rule allows, borders
  were reliably pushed until they were resting against whatever they were not
  allowed to swallow. The whole box is what counts now, with clearance around
  it, and the padding is given up rather than the clearance when the two
  compete.
- **`validate_model` says when a boundary will be drawn in pieces.** A frame
  whose members do not sit together draws one rectangle per cluster, which is
  a real convention and rarely what the author of a single `frame` line
  expected. The review notes now name it, and say the remedy is the grouping
  rather than hand-written coordinates.
- **The MCP model-authoring prompt warns about frames before they are
  written.** An agent drafting a C4 model is now told to keep the count of
  boundaries low and to put only elements that genuinely belong together in
  one — the cost of getting it wrong is paid in a picture nobody can read, and
  it is much cheaper to avoid while drafting than to notice afterwards.
- **The MCP integration is out of beta, and says what you may depend on
  instead.** The "Beta" pill in the navbar, the callout above the endpoint on
  `/mcp` and the marker in the page title are gone. In their place is a plain
  commitment: the endpoint URL, the tool names and their arguments are stable
  and will not be renamed or dropped without a major release, while response
  _wording_ is prose and is reworded whenever a clearer sentence exists — so
  match on what a tool documents it returns, never on the exact text. The
  server's `initialize` payload carries the same sentence, so an agent that
  never sees the page still learns where the line is. The `.alab` format is
  still marked beta; that is a separate claim and it has not changed.
- **The home page offers both ways to give an agent the format.** It showed the
  MCP install command alone, so the skill — the cheaper route, and the one that
  needs no connector at all — was reachable only by a reader who had already
  decided to add a server. Both commands now sit side by side, framed
  identically so they read as a choice rather than as two steps.
- **`/mcp` and `/validate` say less.** The beta box above the endpoint, three
  paragraphs of pitch in the skill section, and a sentence on `/validate`
  explaining which parser it uses have all gone; the endpoint now follows the
  opening sentence directly. Nothing a reader can act on was removed.
- **The review notes on `/validate` no longer claim to all come from C4.** The
  panel read "N C4 review notes" and told you every one came from
  c4model.com — five of them are arch-lab's own, about how a document will be
  drawn and read, and c4model.com has no opinion on any of them. A reader
  following that link for the note they had just been shown would not have
  found it.
- **"How you actually use it" stopped being a wall of text.** The passage
  answering "can I edit a diagram on the canvas, and which kinds" was built by
  joining all nine of the capability grid's gesture clauses into one sentence,
  which had reached 1,430 characters — a single unbroken paragraph taller than
  the three steps under it. It now answers the question: all nine notations are
  edited as text, three of them — C4, sequence and flowchart — also on the
  canvas, where a drag writes a position or an order into that same text. The
  full list of nine gestures moved to `/llms-full.txt`, as a list, which is the
  document whose job is to be exhaustive.
- **The C4 diagram opens as the diagram.** The strip of hint text that sat
  permanently across the bottom of the canvas — click for details, double-click
  to zoom, Esc steps back, drag to pan — is gone. Every clause it carried is
  now a step in the feature tour behind the **?** button under the diagram,
  including the two it was the only home for: modifier-and-scroll zooming, and
  what a plain drag does (it pans a read-only canvas and draws a selection box
  on an unlocked one, and the step names the **Select / Pan** toggle either
  way).
- **The tour waits to be asked.** It no longer opens itself on a first visit,
  on either the C4 or the sequence viewer — press **?** when you want it. With
  nothing appearing uninvited there is nothing to silence, so the tour's
  "Don't show again" control and the per-browser flag behind it are gone; a
  browser that had dismissed the old tour is not treated differently from one
  that never saw it.
- **An agent working over MCP now asks you instead of guessing.** When a call
  reaches a fork the server can prove but cannot settle — text whose header
  names a different notation than the tool that got it, a valid C4 model whose
  relationships read as numbered steps, a link that has to open at one of
  several diagrams, an `@icon` query matching several marks and none called
  that, a model too big for a link — the result now opens
  `ASK YOUR HUMAN BEFORE CONTINUING`, states why it stopped, and lists two to
  five numbered choices with what each one costs and a free-text escape. The
  server's own handshake tells connecting agents to stop on that line and put
  the question to you. It is deliberately rare: every document arch-lab ships
  as an example passes through its own validator with no question at all, an
  explicit `diagram_id` or `format` is never second-guessed, and the review
  notes stay review notes.
- **Handing a gantt, ER schema, dictionary, timeline or lifecycle to the C4
  tools is no longer an error.** All five used to come back as
  "INVALID … line 1, column 13", which reads as a syntax problem when the
  syntax was fine and only the tool choice was; flowcharts, use-case and
  sequence documents were redirected in prose. All eight are now the same
  question, naming the tool that reads the document — and saying not to "fix"
  line 1, which was the repair an agent reached for and which destroys the
  rest of the file. **For MCP clients this changes a result's `isError` flag
  from true to unset on those calls** — a break on a beta surface, and the
  reason it is worth it is that an error result teaches a model to retry with
  a guess, which is the behaviour being removed.
- **`get_syntax_reference` no longer implies it covers the whole format.** It
  documents C4 and sequence grammar and says so, names the seven notations it
  does not cover, and points at the bundled examples, which are
  parser-verified and are the real reference for those. An agent told to "read
  the grammar first" before writing a gantt used to get 22 KB of C4 with the
  word `gantt` nowhere in it.

### Fixed

- **Clicking the empty canvas closes an ER focus panel again.** The backdrop
  that clears a focus was a rectangle inside the drawing, so it covered the
  diagram and not the ground around it — and the ground is most of what you see
  and the first place anyone clicks to deselect. Worse, the pan gesture claimed
  the pointer the instant you pressed, which re-targeted the click away from
  whatever was under it, so even a click inside the drawing did nothing. The
  pane is the backdrop now, as it already was on the flowchart and use-case
  canvases, and panning claims the pointer only once the drag has actually
  travelled — so a pan no longer throws away the table you had focused.
- **The focused ER table is visible on the table.** Dimming everything else says
  which tables are out; it never said which one is in, so the box you had just
  clicked looked exactly like every other box and you found it by hunting for
  the one that had not faded. It now lifts off the canvas on an accent shadow.
  No stroke, fill or glyph the notation owns is touched — the recoloured
  outline this replaced was removed twice for restyling half the schema on one
  click, and it is not coming back.
- **A focused ER relationship glows.** Dimming subtracts and the travelling
  light moves, but neither of them points, so the chosen line was still the
  same weight as the ones around it. Light now spills off it, hugging its route
  — three widening strokes under the line rather than a shape boxing it, so
  nothing washes over the notation and a bent connector is lit along its bends
  instead of sitting inside a circle.
- **A focused ER relationship stands out.** Dimming the rest was doing all the
  work, and it borrowed the tables' own dimming floor — the opacity at which a
  column name is still readable — for the connectors, which carry no text. So
  the chosen line sat at the same weight as four others while its travelling
  light, tuned for an ambient gesture, was absent from it two thirds of the
  time. The unrelated lines now go further down than the tables do, and the
  light on the focused line runs continuously instead of passing occasionally.
  No stroke, width or arrowhead changes in either direction.
- **Clicking an ER relationship no longer draws a violet rectangle round it.**
  Nothing authored that rectangle: clicking an SVG element that carries a
  `tabindex` gives it `:focus` without `:focus-visible`, the browser still
  draws its own `outline: auto` for that, and the app tints every outline with
  its focus colour — so the ring appeared, and an outline always boxes the
  bounding box. On a three-segment orthogonal connector that is a rounded
  rectangle around the whole route, with its fourth side hidden behind the
  table it entered. Both the connector and the table now suppress the native
  ring on `:focus` as well, which is what the use-case and flowchart canvases
  already did.
- **The ER keyboard focus ring is a shape rather than a repaint.** It used to
  recolour the connector along its whole length, which is the third focus
  repaint removed from this canvas; it is now its own outline riding the
  connector's geometry, in the same focus colour every other ring in the app
  uses. A table's ring is its own padded outline, so focus no longer thickens
  its border.
- **Two ER relationships leaving one table no longer leave from the same
  point.** Every connector attached at the midpoint of the side facing the
  other box, so `customer -> order` and `customer -> address` began at one
  pixel, ran the same stub and turned in the same corridor — one going up and
  one going down. Each line was correct and the pair drew three sides of a
  rectangle around empty canvas, which is what a highlighted relationship
  looked like. Connectors now fan along the side, ordered by where their target
  sits so they do not cross on the way out, using the same rule the C4 canvas
  fans by. A table carrying one connector per side is exactly where it was.
- **The light travelling an ER relationship is a comet again, not a capsule.**
  The connector's travelling mark was two hard-edged bands — a 2.5-wide head
  under a 9-wide halo — and its length was fixed in diagram units, so it was a
  stub on a long route and a belt on a short one. Focusing a table painted both
  bands in the accent, which is where it read worst: a fat violet slab sliding
  along the line you had just asked about. It is now the three-band comet the
  flowchart and sequence canvases draw, sized as a fraction of the connector it
  rides, so every relationship carries the same gesture whatever its length.

- **The skill no longer claims to be the complete `.alab` grammar.** It teaches
  five of the nine notations; the flowchart, use-case diagram, ER diagram and
  data dictionary have no section in it and are taught by a worked example
  instead. It now says so, and names them, so an agent that reads it before
  writing a flowchart does not conclude the format has none. Its frontmatter
  said "C4 diagrams and sequence diagrams" long after gantt, timeline and
  lifecycle were added; both lines are derived from the section list now.
- **A layer whose coordinates happen to match the layout is no longer counted
  as unplaced.** An element line carrying `(40,40 176x88)` beats the layout
  whether or not those numbers are the ones the layout would have chosen — so a
  diagram written out with its own default coordinates refused every direction
  while the menu counted nothing placed, said nothing before the press and
  raised no warning after it, and **Let the layout place them** left exactly
  those coordinates in the file. Placement is now read from what the document
  states rather than from comparing numbers: the count is right, the warning
  appears, and the release takes every coordinate off the layer.
- **A whole-file direction now warns before the press, not only after it.** The
  note saying how much of the diagram a direction cannot move sat above the
  layer rows only, so pressing `Whole file` wrote a line, moved nothing and
  said nothing at all. One note, above every row in the menu.
- **A parse error no longer says where twice.** Every `validate_<kind>` and
  `format_<kind>` tool over MCP, and every error example in the syntax
  reference and the bundled `alab` skill, opened with
  `line 5, column 7: line 5, column 7: …` — the location was printed, then
  printed again by the parser's own message. One location, once.
- **A boundary no longer draws one huge rectangle around half the diagram.** A
  boundary's box came from the bounding box of everything in it, which is right
  only while its members sit together — so a boundary holding an inbound
  gateway near the top of a flow and a webhook gateway near the bottom spanned
  the whole diagram and swallowed two other boundaries and four elements that
  were not its members. A boundary whose members are scattered now draws **one
  rectangle per cluster**, each captioned, and no rectangle ever encloses an
  element that is not its member. A boundary whose members sit together is a
  single rectangle exactly as before.
- **An element no longer shows half a sentence.** The description was drawn on
  the element clamped to one line, which for anything worth writing meant a
  sentence cut mid-word — "Validates the request and…". It cost the height of a
  line and delivered nothing; the full text is in the detail panel and on hover.
- **A connector no longer disappears behind an element it does not connect.**
  A relationship whose line grazed an unrelated box vanished behind it and
  reappeared past it, which on a busy diagram is how a reader joins up the
  wrong two ends. Those connectors now bow around the obstruction — the same
  curve the second relationship between one pair has always used, so no new
  visual language — and a connector with nothing in its way is drawn exactly as
  before. A connector aimed straight through the _middle_ of an element is left
  alone deliberately: clearing that needs a bow so wide it reads as a third
  element's border, and the fix for it is a `via` waypoint or a different
  layout.
- **A relationship's label now fades with its own connector.** Selecting one
  relationship dimmed every other line and left the words naming them at full
  strength on top, because a label is drawn in a separate layer from the
  connector it belongs to and nothing had ever joined the two.
- **A relationship's label no longer lands on top of an unrelated element.**
  The chip used to sit wherever the connector's midpoint fell, so on a diagram
  with a long relationship passing near a third element the sentence naming
  that relationship was drawn over a box — you could see there was a label and
  not what it said. Chips now step off the anchor until they clear both the
  elements and each other, preferring to sit beside their own line rather than
  slide along it, and preferring to overlap another label rather than an
  element, because a label crossing a label is legible and a label under a box
  is not there at all. **The exported SVG and PNG place every chip exactly
  where the canvas does** — the two used to size and position it separately.

### Added

- **Hovering an element on a C4 diagram now shows you what it connects to,
  without clicking.** The element under the cursor and everything one
  relationship away from it hold full strength while the rest of the diagram
  recedes — so following a path is a matter of moving the mouse, where it used
  to mean clicking each element in turn and pressing Escape to get back. Hover
  recedes the diagram less far than selecting does, so a preview still reads as
  weaker than the commitment that opens the details panel, and **a selection
  wins**: once you have clicked, the cursor stops re-aiming the focus. Tabbing
  gets exactly the same reveal as hovering, rather than a focus ring and
  nothing. It animates nothing at all — the only moving light on the canvas is
  still the selection itself — and a reader who has asked for reduced motion
  gets the reveal without the cross-fade.
- **A flowchart can now be edited on the canvas, not only in the text.** Click a
  step and its label, technology, tags and details are editable in the dock the
  canvas already opened; click an arrow and its guard label is too, with a
  Remove button beside it. Dragging from the handle under a selected step onto
  another step draws a new arrow. Every change is a patch to the lines it is
  about, so comments, blank lines and your own spacing survive it. The padlock
  at the canvas's top right locks and unlocks all of this, and — as everywhere
  else — the canvas opens locked.
- **A flowchart step can be dragged to a position and pinned there.** The
  `.alab` flowchart grammar takes an optional `(x,y)` on a node line now, and
  dragging a step writes it. A step with no `(x,y)` is still solved from the
  arrows exactly as before, so **every flowchart already on disk or in a share
  link lays out unchanged** — this is a minor addition, not a breaking one.
  Pinning is deliberately not free of consequences: a pinned step can overlap a
  solved one and an arrow into it can run backwards up the page, and the layout
  has no opinion about either. What it does have an opinion about is the frame:
  a step pinned outside the space the arrows would have given it makes the
  canvas **wider**, rather than being cropped at the edge — on screen, in
  fit-to-view, and in the SVG, PNG and GIF you export, which all frame the same
  rectangle. There is no unpin gesture yet — delete the `(x,y)` in the source
  pane. (Reverses a decision recorded in the previous release; both ADRs are
  kept.)
- **Clicking an arrow lets you insert a step into it.** `a -> b` becomes
  `a -> new step -> b`, with the guard label staying on the first half, so a
  decision's branch condition is not silently reworded. The new step arrives
  unpinned, so the layout places it.
- **Drag on empty canvas to lasso several steps and wrap them in a group** —
  the same gesture the C4 canvas already had, including its Select/Pan toggle
  beside the zoom pill, Select as the default once the canvas is unlocked, and
  selection on full containment so a box that merely clips a step does not
  conscript it. Shift-click extends a selection, and the dock's Add to
  selection button makes the whole gesture reachable from the keyboard. Only
  steps declared next to each other can be grouped — a flowchart group is the run of lines
  nested inside it, so a group over scattered steps cannot be written down at
  all. When the selection is not a run, the canvas says which steps are in the
  way rather than greying the button. Nothing moves and no arrow changes: the
  frame is a bracket around steps that were already neighbours.
- **The connect drag declines three arrows rather than drawing something that
  reads as broken:** a step pointing at itself, a duplicate of an arrow already
  there, and one leaving an end terminator or arriving at a start. Each says
  which. Hand-written `.alab` still accepts all three — only the gesture
  declines to author them.
- **In a Mermaid pane, only the gestures Mermaid can hold are offered.**
  Editing a step's fields, dragging it to a position, and inserting a step are
  all refused there — Mermaid has no slot for details, technology or tags, no
  syntax for a coordinate, and it renames ids outside its own alphabet, so each
  of those edits would be lost on the next parse. Drawing and removing arrows
  still work, because those survive the round trip. Each refusal says which
  fields switching the pane would buy you.

- **The themes are now something the site actually says it has.** The home page
  has a short section naming all nine and what a theme reaches — node fills,
  connector ink, the canvas ground and the SVG or PNG you export — `/faq`
  answers "does it have a dark mode", and `/llms.txt`, `/llms-full.txt` and the
  home page's structured data carry the same sentence, so an assistant asked
  what arch-lab looks like has something to quote. Nothing about the themes
  themselves changed.
- **A third bundled gantt, an agile sprint** — `/live/gantt/search-sprint`, and
  on the examples index. The two plans already bundled are migrations, where the
  work sets the length; a sprint fixes the length first, so its ceremonies sit on
  a cadence instead of falling out of a dependency, three of its stories run side
  by side out of planning, and the only chain with no float is the story blocked on
  another team that finishes four days after the review. Deleting its `starts`
  line turns it into a reusable sprint template on a relative axis.
- **Gantt charts now convert to Mermaid as well as from it.** The playground's
  format toggle rewrites a plan as Mermaid `gantt`, and a pane holding Mermaid
  downloads under a `.mmd` name. One plan cannot make the trip and says so
  instead of guessing: a chart with no `starts` date has no calendar to anchor
  to, Mermaid's gantt axis is always a calendar, and the toggle is disabled with
  that sentence rather than inventing a date. What no export carries is the
  computed critical path — Mermaid has nowhere to record a derived chain, and a
  hand-typed `crit` tag would read as a claim rather than as the arithmetic.

### Changed

- **The pastel theme is genuinely pastel now.** It used to be a hot violet-and-pink
  pair; the whole palette is retuned onto a softer, wider wheel — mint, sky,
  periwinkle, lilac, blush, peach and butter — with the wash running sky to
  peach instead of blue to pink, the accent keeping a pink but only one of the
  three jobs the old one held, the destructive red becoming an actual red, and
  every contrast floor still
  measured and met. A diagram saved under the old pastel reopens in the new one.

- **Selecting a gantt bar opens a details panel, and selects less.** Clicking a
  bar used to light its whole dependency chain in both directions, which on a
  sequenced plan is most of the chart; it now lights the bar and the items it
  directly waits for or blocks. The panel — right-hand on a desktop, a sheet on
  a phone, the same one the flowchart and use-case viewers open — names the days
  the item actually occupies, worked out from the plan's start date, along with
  its duration, state, float and what it waits for. The dates name the last day
  the work is done, not the day after. A plan with no `starts` line answers in
  day numbers rather than staying silent.
- **Clicking empty space clears the selection, on the gantt, the timeline and
  the lifecycle.** Previously the only ways out were clicking the same row again
  or pressing Escape — and on the timeline and lifecycle there was no way out at
  all once selecting moved from hover to click.
- **A gantt click has to land on the item, not near it.** The whole row used to
  be clickable end to end, so empty plot space selected whatever row it fell in
  — about three quarters of every row was a target for nothing that was drawn
  there. Now it is the item's name and its bar. A one-day bar, which is six
  pixels wide, keeps a target you can actually hit.

- **A lifecycle click has to land on the item, not near it.** The whole row was
  clickable, so the empty space either side of the drawing selected a state. Now
  it is the dot and its words, and each way out with its own text.
- **Deselecting no longer stops the idle animation.** Clearing a selection
  counted as the reader being busy, so every moving mark stopped for three
  seconds — and selecting did the same. Nothing on these canvases is a sustained
  act to stand aside for, so nothing stands aside any more.
- **Focusing a gantt bar dimmed nothing.** The same defect the timeline and the
  lifecycle had: the entrance animation held every row at full strength for the
  life of the page, and an animation outranks the dimming underneath it.

- **Scrolling no longer stops the idle animation.** Every wheel tick counted as
  the reader being busy, so the motion cut out for three seconds each time — on a
  gantt, a timeline and a lifecycle alike. Scrolling is how you look at more of a
  diagram, which is when the motion is worth having. Moving the pointer across
  the canvas stopped it too, left over from when hovering picked a row out.
- **A lifecycle's returning branch no longer arrives solid and then turns
  dashed.** It drew itself in as a solid line and changed shape the moment the
  entrance finished. It now fades in already dashed.

- **Only the gantt bar you clicked wears the focus ring.** The bars it waits
  for and the bars waiting on it stay at full strength, as they should, but they
  no longer carry the ring as well — three bars claiming to be the one you
  picked told you nothing about which one it was.
- **A click on a gantt bar no longer flickers and clears itself.** The click
  reached the bar and then the pane behind it, so the same press both selected
  and deselected. Nothing stayed lit.

- **A selected row, event or bar now carries a ring, not just a dimmed
  background.** Choosing one used to work only by fading everything else, which
  subtracts and never adds — the thing you picked gained nothing. It now wears a
  ring in the app's focus colour, the same shaped ring the flowchart and
  use-case canvases have always drawn. On the timeline and the lifecycle the
  room for it was reserved when those canvases were written and never used, so
  nothing moves to make space.

- **A timeline or lifecycle no longer stops moving once you select something.**
  The idle animation stepped aside for focus, which was right while focus meant
  hovering and lasted a moment; selecting is a click now and a click stays put,
  so the canvas went still and remained still. The gantt still steps aside, and
  should — there the idle motion and the selected-chain motion are the same
  mark.

- **The focus ring is gone from the gantt, the timeline and the lifecycle, and
  clicking a sequence participant no longer boxes it.** On the first three the
  keyboard target is a band the full width of the drawing, so the ring drew a
  coloured rectangle right across the diagram. Tabbing to a row still lights it
  and fades everything else, which says where you are more clearly than the ring
  did. The sequence canvas had the same box on every click and was believed
  exempt; it was not.

- **Selecting a row on a gantt, a timeline or a lifecycle now takes a click.**
  Pointing at one used to select it, which meant crossing the diagram lit and
  cleared rows the reader never meant to touch. Tabbing to a row still lights
  it without committing, and Enter or Space now selects it — those shapes have
  always announced themselves as buttons and have never answered a key press.
  Click the same row again, or press Escape, to clear.

- **A lifecycle's track sweeps like a timeline's, and a branch that doubles
  back is a dashed line that travels.** The dashes had been put on the track itself, where
  they broke the one continuous mark a reader follows, and they never moved
  anyway. The track now carries a single lit head running its length, the same
  gesture the timeline uses. A branch the subject does not come back from is
  drawn broken and its dashes drift along it — a fifth slower than they were at
  first — so the two kinds of departure are told apart at a glance rather than by tracing the route corner by corner. A
  branch that just stops stays solid; selecting one still makes its dashes run
  faster, which is how it says which way it goes. And a branch the
  subject does not come back from is now drawn broken rather than solid, so it
  says where it goes before your eye reaches the stop mark at the end — it drifts
  outward on the same clock the track drifts down, one motion in two places.

- **A lifecycle's idle animation is now dashes marching down the track**, in
  place of a single lit wash travelling down it once per loop. The track itself
  stays solid and still; the dashes drift over it, sparser and about half the
  speed of the dash that runs on a branch you have selected, so the two never
  read as the same mark. Nothing else about how the canvas moves changed — the
  entrance and the focus motions are as they were. The timeline still washes.

- **Timelines, gantt charts and lifecycles now draw on a panel instead of a
  hairline frame** — the same surface the data dictionary already gives its
  tables, in all nine themes. The diagram area is filled and edged in the pair
  every diagram here already uses for a shape on its background, so the drawing
  reads as a document set on the canvas rather than as marks floating on it.
  Exported SVG, PNG and GIF carry the panel, so downloaded files in every theme
  look different from the ones the previous release produced. This replaces the
  faint per-theme wash and the blurred ruling that were previously listed here
  and never shipped in a release — an opaque panel leaves nothing underneath it
  to tone or to blur. `paper` gets the panel too; its line-art shapes are
  unchanged.

- **Mermaid's `crit` tag now imports as the `at-risk` state**, and `at-risk`
  exports as `crit`. Previously `crit` was read and thrown away. Both spellings
  are an author saying a bar is in trouble, so a chart that arrives marked up
  keeps its markings. `crit` on a task already marked `done` keeps the `done`
  and drops the `crit`, since a finished task is no longer at risk.
- **A Mermaid gantt carrying `accTitle` or `accDescr` now imports.** Those lines
  previously stopped the import with an error about a task row that was never
  written; they are dropped as page metadata, as they already were for
  timelines. Mermaid's `weekday` setting is now refused by name alongside
  `axisFormat` and `tickInterval`, rather than falling through to a vaguer
  error.
- **The playground's "what conversion drops" note told ER, gantt and timeline
  authors what a use-case export drops.** Every notation added after the use
  case inherited the wrong two paragraphs. Each kind now states its own.

- **Focusing an event or a state dimmed nothing.** On both the timeline and
  the lifecycle, hovering or clicking a row was supposed to fade everything
  unrelated so the selection stands out; it never did. The entrance animation
  held every row at full strength for the life of the page, and an animation
  outranks the dimming underneath it. The entrance now ends once it has played.

- **Hovering off a lifecycle branch made it disappear and redraw.** The
  returning line was handed one animation by the entrance and another by focus,
  so leaving focus restarted the entrance's — and it spends its first 420ms
  fully hidden before it starts drawing. Selecting a branch and letting go now
  leaves the line where it was.

- **A short timeline or lifecycle showed a solid line pulsing on and off where
  the travelling wash should be.** The wash's lit head was a fixed length, and
  on a diagram whose spine was shorter than that head the dash pattern became
  invalid and was dropped whole — so the whole line lit up instead of a mark
  moving down it. The smallest timeline the format accepts was less than half
  the length needed. The head is now capped to a share of the line it travels;
  every bundled example and both playground starters look exactly as they did.

- **A timeline's axis, a lifecycle's track and a gantt's day grid were close to
  invisible on the dark themes.** All of them were painted in the colour the
  canvas rules its own background with, which was fine while the drawing sat
  straight on that background and stopped being fine when it moved onto a
  panel: on `midnight` the timeline's axis was one step away from the panel
  under it. The two structural lines are now drawn in the connector colour, and
  the grids in the panel's own edge held back — measured against the panel in
  all nine themes, on screen and in exported files alike. The lightest themes
  change least; `midnight` and `dark` change most.

- **A lifecycle branch that returned to its very first state pointed its arrow
  at blank canvas.** The arrowhead landed in the space above the first state,
  where the track has not started yet, so the one connector on the canvas that
  carries a direction met nothing. It now lands on the start of the line — the
  first state itself, which is where the subject actually re-enters. The
  playground's starter lifecycle returns to its first state, so this was the
  first lifecycle most readers ever saw; a branch returning to any later state
  is unchanged.
- **A lifecycle's return arrow appeared before the line it belongs to.** On the
  entrance it arrived with its row and then hovered, unattached, for half a
  second while its path drew towards it. It now fades up as the line reaches
  it, and the entrance is no longer than it was.

- **The playground offered to convert a lifecycle to Mermaid, and the button
  did nothing.** Pressing it left the text unchanged and the toggle snapped
  back, while screen readers were told the conversion had succeeded. Mermaid
  has no lifecycle notation, so that half of the toggle is now disabled and
  says why, as it already did for a data dictionary.

- **Immersive mode did not cover the screen for a sequence, flowchart or use
  case.** The diagram stayed at pane size with the site header above it, so
  "fill the screen" filled nothing — the pane it shares with the diagram's new
  ground could not position itself.
- **A Gantt plan touched the edge of its own surface.** The section headings and
  the axis caption sit at the drawing's origin, and the plan's panel was drawn
  at exactly those bounds — so "SHAPE IT" ran into the border, on screen and in
  every exported SVG and PNG. The panel now holds the plan with air on every
  side. The sheet is the same size it was, so a downloaded plan is framed as it
  always was, only no longer trimmed to its own text.
- **The playground's "Sample diagrams" menu was missing the lifecycle.** The
  list of kinds was written out by hand and the ninth notation was never added
  to it, so there was no way to start a lifecycle document from `/live`. The
  menu is now derived from the one running order of the notations, and leaving a
  notation out of that order no longer compiles.
- **The source pane wraps its long lines.** A `desc` sentence or a pasted
  Mermaid line used to run off to the right of a rail perhaps a third of the
  page wide, and reading the end of it meant dragging sideways and losing your
  place in the document. Lines now wrap, and the line numbers stay level with
  them — a wrapped line keeps one number, and the rows below it do not drift.
  Both editable panes get it: `/live` and `/validate`, where a parse error's
  "line 12" is only useful against rows you can still count.

### Changed

- **Each row of the "Sample diagrams" menu now carries its own notation's mark**,
  in that notation's colour — the same marks the examples index uses. All nine
  rows previously showed one generic file icon, in a list whose only job is
  telling nine things apart. The menu also scrolls instead of running off the
  top of the viewport.
- **Gantt charts, timelines and lifecycles now show the document's title.** The
  title and description are drawn on the canvas, above the diagram, and travel
  into exported SVGs and PNGs — an exported plan or timeline with no title
  belongs to nothing. The other five notations that carry a heading already did
  this; these three were the gap.
- **Timelines and lifecycles are drawn on their own sheet**, the same `--node`
  panel the Gantt and the data dictionary use, on screen and in exported files
  alike. All three notations that sit on the well's ruled ground now read as
  documents on a surface rather than ink on the wall. Exported file dimensions
  are unchanged.
- **The examples index now shows the diagrams.** Every showcased document on
  `/demo` carries a preview drawn from its own layout — the real boxes, arrows,
  diamonds, lifelines and spines, at the real proportions, with the labels
  dropped because none of them would be legible at that size. The page used to
  describe nine notations entirely in counts.
- **`/demo` is a two-up card grid instead of nine stacked lists**, which roughly
  halves the scroll. Each card is clickable end to end and opens the playground.
  Read-only pages are no longer linked per card — each section now lists every
  one of its examples as a read-only page, under the grid.
- **The kind bar on `/demo` no longer wraps.** With nine notations it had become
  several lines of sticky chrome parked over the page, and a jump could land a
  heading underneath it; it is one scrolling line at every width.

- **The canvas ground is now two layers, and one of them adapts to the zoom.**
  A **rule** — the grid or dot field — belongs to the drawing: it pans and zooms
  with it, and it now _subdivides_. There is a ladder of pitches, each five
  times the last, and only the levels that land at a comfortable on-screen size
  are drawn, fading in and out at the edges. Zoom in and a finer grid appears;
  zoom out and the finest fades while a coarser one takes over, so the ground
  never becomes a grey wash at 10% or four lines on a page at 400%. A
  **material** — paper fibre, e-ink particles, a glass sheen — is the sheet, and
  is fixed: it does not zoom, and it does not pan.
- **`paper`, `eink` and `glass` now have a real ground texture.** `paper` gets
  laid fibre, `eink` a field of discrete particles, `glass` a single diagonal
  sheen. All three are fractal grain rather than a printed lattice, so there is
  no pattern for the eye to lock onto.
- **The dot field is back where it belongs, and gone where it does not.**
  `light`, `pastel`, `dark`, `midnight` and `glass` show dots; `blueprint` shows
  its minor/major ruling; `paper` and `eink` show their material and no dots,
  because a dot grid on fibre is two grounds competing; `contrast` shows
  nothing at all, as before.
- The ground is quieter. Both strengths were lowered.
- **The ground fills the pane in every notation.** It used to stop at the
  drawing's edge on the eight non-C4 canvases, so a wide pane was half ruled and
  half bare and switching notation changed whether the paper reached the edges.
  A sheet does not stop where the drawing stops.
- **A Gantt plan is now drawn on its own surface.** It is the one notation whose
  own marks are a lattice — time ticks and section rules — and two lattices on
  one canvas beat against each other. The surface is the same `--node` panel the
  data dictionary has always used for its table.
- **The home page's hero card and MCP illustration now paint the real canvas
  ground** rather than a hand-typed grid of their own, so the picture of the
  product and the product agree.
- **Exports carry the ground.** An SVG or PNG downloaded from `blueprint` now
  arrives with its ruling and one from `paper` with its grain, in all nine
  notations. An exported file has no zoom, so the grid is drawn at the single
  pitch the document's own scale selects.

### Added

- **An `eink` theme — a ninth palette, with no colour in it at all.** Every
  token is a grey, so a diagram survives a photocopier, an e-reader, a
  monochrome projector, and a reader who cannot use hue. It is a light theme,
  because an e-ink panel reflects rather than emits.

  **The roles are told apart by texture, not by shade.** Everywhere else, a
  person, a database and a queue are three hues. Here they are three tile
  patterns — stippled, ruled horizontally, back-slanted — drawn in one ink, so
  the marker survives being printed, faxed or photographed. Shade still carries
  the ordering, from the near-white of an external system down to the darkest
  fill on a flowchart's terminator, but nothing depends on it.

  **The textures are in the exported SVG and PNG too.** Unlike the canvas grid,
  which stays on screen because it is background, a role texture is the
  drawing: without it the download would be a diagram whose roles are one
  colour. The Gantt is the one place two textures meet — its bars already carry
  a diagonal hatch meaning "this span has a duration" — so no state a Gantt can
  paint rules on that diagonal.

  The eight existing themes are untouched, on screen and in their exports.

- **A `blueprint` theme — an eighth palette.** Deep cyan-navy ground, white
  ink, and a canvas that is properly **ruled**: a fine minor rule, with a
  heavier major line every fifth square. The major rule is stronger than the
  edge of a panel, so a diagram sits on a drafting surface that was ruled
  before anything was drawn on it — every other dark theme dims its grid to
  keep it out of the way, and this one is the inversion. The role colours keep
  their audited hues and are re-mixed for a saturated dark ground, so a C4
  diagram, a flowchart and a Gantt read the same way here as anywhere else.

- The **dark** theme's canvas is lighter. The well a diagram sits in was the
  deepest of any theme — far enough below the page that it read as a hole
  rather than a recess. It is still clearly set into the page, just no longer
  the odd one out. Exported SVG and PNG carry the new ground too, so a
  downloaded file still matches the screen.

- **Every notation now has a grid behind it.** Only the C4 editor ever drew
  one: the other eight notations sat on a bare well in every theme, and so did
  the C4 viewer — the canvas a shared link opens in. All ten canvases now paint
  the same field at the same pitch, and it stays locked to the drawing when you
  pan, scroll or zoom.

- **A theme can now rule that canvas**, with its own minor and major lines,
  instead of the single-strength grid every theme shared. It is opt-in and only
  `blueprint` takes it up: the other themes paint exactly the grid they painted
  before, and the ones that claim to be no material at all — `light`, `dark`,
  `pastel`, and especially the high-contrast theme — are deliberately left
  plain, because a texture behind a drawing competes with it.

  The grid is screen chrome and stays **out of exported SVG and PNG**: a
  diagram dropped into a deck arrives as the drawing.

- **Lifecycles — a ninth notation.** `archlab 1.0 lifecycle` draws one named
  thing moving: what it went through, and where it can end up. States are dots
  on a spine in the order they were written; branches leave that track to the
  side and either stop or come back.

  **It overlaps the flowchart, and that was accepted rather than argued away.**
  The rule this project holds a new notation to is that it must answer a
  question the existing ones cannot, and this one does not: every picture it
  draws is a flowchart a flowchart could draw, and the flowchart could draw
  more of them. It ships because it was asked for explicitly and reaffirmed
  after the overlap was shown. What is genuinely different is a
  SUBTRACTION — the grammar cannot express an arbitrary graph — and what that
  buys is presentational: the picture is guaranteed to read as elapsed time
  down one spine, where a flowchart of the same content is laid out by rank
  and says nothing about the order things happened in. The full argument is in
  `src/types/lifecycle.ts`, so the next reader finds the trade recorded rather
  than assuming it was missed. **This is the second and last such waiver**: a
  tenth notation has to clear the bar.

  - **Draws** a vertical spine with a dot per state, its label and note to the
    right, and its departures in their own lane to the left at a smaller size.
    A final state and a terminal branch carry a stop BAR rather than a colour,
    and a returning branch travels in a reserved channel back into the track,
    re-entering in the gap above the state it rejoins — so it crosses no state
    it does not touch. This kind has **no palette**: every distinction it
    draws is structural, so a shape says it in greyscale and in a screenshot,
    and no per-theme colour audit is owed.
  - **Refuses**, by name, everything that would make it an arbitrary graph.
    There is no line between two states at all — the track IS the order they
    are written in — so `to`, `next`, `then`, `goes` and `after` on a state or
    an exit line are refused; a `rejoins` naming a state declared LATER is
    refused as a shortcut along the track; an `exit` inside another `exit` is
    refused, so branch depth is always one; and a second `subject` is refused,
    because a lifecycle follows ONE thing. Each refusal names
    `archlab 1.0 flowchart` and says to write one instead.
  - **Has no Mermaid dialect, and none was invented.** `stateDiagram-v2` is a
    state MACHINE — every transition that could happen, from anywhere to
    anywhere — which is exactly the arbitrary graph this notation exists
    without, and `journey` scores satisfaction against tasks. Importing one
    would mean inventing a main track its author never wrote; exporting one
    would present a subtraction as a superset. So the converter was skipped
    rather than approximated, and every surface that lists dialects says so.
  - **Lays out** from the text, never a grid. Every state's height is the
    greater of its two columns — its own wrapped label and note, and the stack
    of its branches — so a state with three annotated exits is much taller
    than one with none.
  - **Moves** four ways, each answering something a still frame cannot: states
    arrive in track order, each WITH its own departures ("at this point, these
    are the ways out"); the spine draws and then the returns draw along it; a
    wash travels down the spine once the reader has been still, because a line
    of identical dots cannot say which way time runs; and a selected state
    breathes while a lit returning branch gets a travelling dash showing which
    way the subject goes back — the one connector motion here, and the only
    mark on the canvas whose direction is its whole content. All of it holds
    still for reduced motion AND for the app-wide idle toggle, focus motion
    included, which is stricter than any other canvas here.
  - **Exports** SVG and PNG, and shares by link, like every other kind. An
    unreachable state is faded in the exported file as it is on screen — that
    fade is a fact about the document, not a state of the canvas.
  - **Is authorable by an agent.** `validate_lifecycle` and `format_lifecycle`
    join the MCP surface. Validate reports what a parse cannot see: a subject
    that never terminates, states stranded after a state marked `ends`,
    branches with no `when` condition on them, states named as ACTIONS rather
    than conditions — which is a flowchart written in this notation, and the
    only place in the product that will say so — and a document with no
    branches at all, which is a milestone timeline.

  No existing document, share link or route changed. The eight existing
  grammars refuse a lifecycle by name and the lifecycle parser refuses theirs,
  so a file that opened before opens unchanged.

- **Milestone timelines — an eighth notation.** `archlab 1.0 timeline` draws a
  history: what happened when, and which period it happened in. Events are
  points on a spine, grouped into named periods.

  **It overlaps the gantt, and that was accepted rather than argued away.**
  The rule this project holds a new notation to is that it must answer a
  question the existing ones cannot, and this one does not: a gantt made
  entirely of milestones draws the same content, and a list of dated events
  reads nearly as well as prose. It ships because it was asked for
  explicitly. What is genuinely different is a subtraction — no duration, no
  dependency, no participant — and what that buys is presentational: a page of
  long event labels with nothing else competing for the width. The full
  argument is in `src/types/timeline.ts`, so the next reader finds the trade
  recorded rather than assuming it was missed.

  - **Draws** a vertical spine with a dot per event, its label beside it and
    an optional note under that, in bands headed by the period. Vertical
    because the label is the whole element: across the page each one would get
    the gap to its neighbour to be read in, which is about eight characters.
  - **Refuses**, by name, everything that would make it a worse gantt: a
    duration, an `after`, an `at`, a status word and an id. Each refusal names
    `archlab 1.0 gantt` and says to write one instead. Nothing in a timeline
    measures — a period label is a string, never read as a date.
  - **Converts** to and from Mermaid `timeline`, **both ways**, unlike the
    gantt next door: a timeline computes nothing and has no status vocabulary,
    so Mermaid holds everything it says. `<br>` becomes a real newline and a
    continuation row (a line beginning `:`) folds into the period above it.
    Mermaid's `section`, which groups periods one level further up, is
    **refused by name** rather than flattened, and so is a period row listing
    no events. Export drops an event's description and its `#tag`s, which
    Mermaid has nowhere to put.
  - **Lays out** from the text, never a grid. Every event's height is solved
    from its own wrapped label and note, and every period's from its events' —
    so a band with more in it is taller, and the bands' relative sizes say how
    much happened in each.
  - **Moves** three ways, each answering something a still frame cannot:
    events appear in the order they happened, a wash travels down the spine
    once the reader has been still (a line of identical dots cannot say which
    way time runs), and the selected event breathes while the rest dim. All of
    it holds still for reduced motion and for the app-wide idle toggle. There
    are no connectors on this canvas and none were invented to have something
    to animate.
  - **Exports** SVG and PNG, and shares by link, like every other kind.
  - **Is authorable by an agent.** `validate_timeline` and `format_timeline`
    join the MCP surface. Validate reports what a parse cannot see: periods
    written out of sequence — nothing else in the product reads a period label
    at all, so the diagram draws the wrong order confidently — and events
    carrying a duration or a dependency in their label, which is the document
    asking to be a gantt.

  No existing document, share link or route changed. The seven existing
  grammars refuse a timeline by name and the timeline parser refuses theirs, so
  a file that opened before opens unchanged. A file headed
  `archlab 1.0 timeline` from before the gantt was renamed now reaches this
  parser and is refused with a message naming the gantt and the header to
  change it to, rather than a syntax error about its body.

- **Gantt charts — a seventh notation.** `archlab 1.0 gantt` draws a Gantt
  chart: how long each piece takes, and what can't start until it's done. It is
  the only kind here that puts duration on a measured axis — sequence owns
  order and flowchart owns dependency, and neither can say "thirteen days".

  - **Draws** tasks as bars, zero-duration milestones as diamonds, and named
    sections as bands. Four reporting states — planned, in flight, done, at
    risk — coloured from the palette the other kinds already use, so the set is
    complete and contrast-measured in all seven themes on the day it ships.
  - **Schedules.** Durations and `after` dependencies are solved into earliest
    starts, float, and the **critical path** — the chain that decides the end
    date. It is computed, never declared: there is no `crit` keyword, because a
    typed critical path can contradict the arithmetic and then the picture is
    simply wrong.
  - **Converts** from Mermaid `gantt`, **one way only**. `section`, tasks,
    `after`, `:milestone`, `done`/`active` and `dateFormat` all carry over.
    Mermaid's `crit` is **dropped** — theirs is a decoration the author types,
    ours is derived. `excludes`, `weekend`, `todayMarker`, `axisFormat`,
    `tickInterval`, `inclusiveEndDates`, `until`, sub-day durations and
    non-ISO date formats are **refused by name**, never approximated. There is
    no export to Mermaid at all: the at-risk state and the derived critical
    path have no equivalent there, and an emit would discard the first and
    misrepresent the second.
  - **Lays out** from the dependency graph, never a grid. Rows are sorted
    topologically inside their section with declaration order breaking ties, so
    no connector ever points upward, and each dependency picks a routing
    channel that crosses no bar it does not touch.
  - **Moves** three ways, each answering something a still frame cannot: rows
    rise in dependency order, the critical chain retraces itself once the
    reader has been still, and selecting any item runs a current along its
    chain in both directions. All of it holds still for reduced motion and for
    the app-wide idle toggle.
  - **Exports** SVG and PNG, and shares by link, like every other kind.
  - **Reads and writes dates, or neither.** One optional `starts 2026-09-07`
    header line turns the axis from `W1, W2, W3` into calendar dates. Nothing
    else in the document changes, because every position is stored as a day
    offset and only the axis knows what a calendar is. A duration is a count of
    calendar days, not working days.
  - **Is authorable by an agent.** `validate_gantt` and `format_gantt`
    join the MCP surface. Validate reports what a parse cannot see: dependency
    cycles, `after` entries that constrain nothing, sections holding only
    milestones — and the critical path itself, which nobody can read off their
    own text.

  No existing document, share link or route changed. The six existing grammars
  refuse a gantt by name and the gantt parser refuses theirs, so a file
  that opened before opens unchanged.

  The kind was written under the working name `timeline` and is called `gantt`
  everywhere it ships. Renaming a grammar header word is normally a breaking
  change; this one is not, because it happened before the notation was
  released — no `.alab` file, share link or route has ever carried the old
  word — and it leaves `timeline` free for the milestone-style notation that
  will want it.

- The theme picker opens with a **System** row, above the seven palettes. It is
  where a reader starts, it says what it currently resolves to ("Follows your
  system · light right now"), and it is the way back after picking a palette —
  choosing any named theme pins it and stops the system deciding. Only one row
  is ever ticked: while following, the palette in use is named in the System
  row's own hint rather than by a second tick further down the list.

- The theme picker is reachable in immersive mode, in the strip under the
  diagram, on all eight notations. Immersive covers the site header — and with it
  the only theme control — so choosing a lighter ground for a bright room or a
  darker one for a projector meant leaving the mode you had just entered to
  present. It appears only while immersive, since the header carries it
  everywhere else, and its menu opens upward over the diagram. Escape closes
  the menu first and exits immersive on the next press.

- The Share panel offers "Open immersive": the link it mints opens the diagram
  filling the recipient's window with the site chrome hidden, for a diagram
  meant to be presented rather than read alongside its source. Off by default,
  offered for both an edited document and a bundled model, and the recipient
  leaves with Escape or the canvas's own toggle. It rides in the link as
  `?i=1`, so it survives the older `/live/*` and `/view/*` paths and is honoured
  on arrival rather than after a flash of the page around it.

- An element's type can be changed in the details panel on the editable C4
  canvas. The select offers only the types legal at the diagram's level; a
  node still at its old type's default size adopts the new type's default,
  while a hand-sized node and a chosen icon keep exactly what the author set.

- An element's tags can be edited in the same panel. The field owns the plain
  tags; a tag that carries the element's colour stays with the colour control,
  and the form says so rather than hiding it.

- A selected boundary can be removed from its card on the editable C4 canvas.
  Removal takes only the boundary itself: its elements and any nested
  boundaries stay on the canvas and move one level out, in one undo step —
  the same behaviour the editor's boundary delete has always had.

- A selected relationship on the editable C4 canvas can now be edited and
  deleted, not just read. The relationship card grows a pencil — label,
  technology, direction (one-way, bidirectional, undirected) and line style
  (solid or dashed) — and a bin; Delete or Backspace with a connector
  selected removes it too. Edits land as a one-line patch of the source text,
  a delete takes exactly its own line and leaves both endpoints alone, and
  Cmd/Ctrl+Z undoes either. A hand-written `style=solid` survives edits that
  do not touch the style control.

- The element colour control offers any colour, not just the five presets: a
  colour wheel and hex entry sit beside the swatches. A picked colour is
  gently adjusted — hue kept, lightness moved the minimum distance — whenever
  the exact hex would be illegible on any theme, and the form says so beside
  a preview of what will actually be painted. Picking the same colour on a
  second element reuses the first one's `tagcolor` line instead of minting a
  duplicate.

### Removed

- The standing "Inspect the diagram" hint no longer occupies the top-right
  corner of a diagram with nothing selected. It explained that elements and
  connectors are clickable and never changed once read; the corner now stays
  empty until a selection puts a card there.

- The "View mode · read-only" tag beside the model title is gone. It claimed
  read-only whatever the lock was doing, so unlocking a C4 canvas to edit it put
  "Editable" in the strip above the diagram and "read-only" in the strip below
  it at the same time. The strip above the canvas is now the only place the
  state is spelled out.

### Fixed

- **Two arrows returning from the same step to the same step are two arrows
  again.** A flowchart with, say, both "penalty expired" and "penalty removed"
  going back from one state drew them at identical heights: one line on top of
  another, both arrowheads on one pixel, and only one of the two guard labels
  readable — so a chart that named two ways back showed one. Each returning
  arrow now leaves and lands at its own height on the step's side, and the
  guard names stack in the same order as the lines they belong to.

- **A loop that reads as a frame takes the other side instead.** A returning
  arrow leaving the rightmost step of its row used to aim for its target's left
  side, find its own left side blocked by a neighbour, and fall back to going
  down, all the way across the chart, up the far edge and in — a dashed
  rectangle enclosing steps it has nothing to do with, which is what a group
  frame looks like. When one side is clear at _both_ ends, it now takes that
  side and stays a short hook.

- **A guard label under a step is a guard label nobody can read.** When the
  layout could find no clear spot for an arrow's label it silently kept its
  first guess, which for a returning arrow is inside the step it leaves — and a
  step is painted over its labels, so the name vanished apart from the last
  letter or two poking past the box. Labels now retreat to a spot clear of the
  boxes even if it crosses a line, and on both the canvas and every export they
  are painted last, so a crowded guard is crowded rather than absent.

- A Gantt chart has air around it again. The section headings, the axis caption
  and the section rules all start at the very edge of the drawing, and since the
  well grew a ruled ground — drawn inside the chart rather than on the pane —
  that ground ended exactly where the text began, so the plan read as printed
  past the trim. It is worst on `blueprint`, whose ruling makes the edge
  visible, but it was every theme. The chart now carries the same margin its
  exported file has always had, so a downloaded PNG is framed the way the screen
  frames it. No bar, tick or connector moves.

- The `paper` theme is lighter. Its cream stock read as dark to present on, and
  the ground itself has moved — the page, the diagram well, the panels, the node
  surface, the role fills and the tag band all rise together, so the theme is a
  lighter paper rather than a shallower recess. The hue and warmth are
  unchanged; the well keeps the same house-step recess under the page every
  other theme has. A diagram exported from `paper` carries the lighter stock
  too, and every ink, role fill and Gantt colour measured on it has been
  re-measured.

- The ground behind a diagram no longer changes shade depending on which
  notation is open. Sequence, flowchart and use-case diagrams sat in the
  slightly recessed well the palette defines for them, while ER, data
  dictionary, gantt, timeline and lifecycle diagrams sat on the page's own
  chrome colour — visible in every theme, and most in immersive mode, where the
  ground is the whole screen. The pane now paints that well once for every
  notation, so a tenth cannot arrive on the wrong colour.

- An agent asking arch-lab for an example is shown all nine notations. The MCP
  `list_example_models` and `get_example_model` read only the C4 registry, so
  the nineteen bundled sequence, flowchart, use-case, ER, dictionary, gantt,
  timeline and lifecycle documents were invisible to the surface that cannot
  browse `/demo` to find them. The listing is now grouped by notation, with
  what each kind is for and counts taken from the parsed document, and a fetch
  by id resolves across every registry and says which notation it found.

- The toolbar under a sequence, flowchart, use-case, ER or data-dictionary
  diagram is now built to the same metrics as the one under a C4 diagram. It
  had the pane's top-strip padding instead of the C4 footer's, so the same
  buttons sat in a row 8px shorter with a quarter of the side padding, against a
  different ground — and the Immersive button and the theme dial were borderless
  in a row of bordered ones. Most visible in immersive mode, where Share and
  Export are hidden and that row is the whole toolbar. A reader switches
  notation by typing, so the chrome around the drawing no longer moves when they
  do.

- The theme menu now opens where there is room for it. It was placed above its
  button unconditionally, so on a short window — or with the button low in an
  immersive pane — the list ran past the top edge and the rows past it were
  simply not there, with no scrollbar to say anything was missing. It now
  measures the space on both sides when you open it, keeps its usual side
  whenever a usable amount of the list fits there, and caps its height to the
  room actually available so it scrolls instead of spilling.
- The theme menu no longer gets cut off when it opens from an immersive diagram
  on a short screen. Eight rows opening upward could run past the top of the
  pane, which clips them with no scrollbar to say anything was missing.

- Clicking an element on an editable C4 canvas works again. The change that
  made a bare drag draw a selection box claimed any press that landed
  _inside_ the pane — and React Flow renders every node inside it — so
  pressing a node was cancelled before it could select or drag. The box now
  claims only the background itself.

- Clicking the background of an editable C4 canvas works again. Making a bare
  drag draw the selection box meant the canvas had to cancel the press it
  claimed, and cancelling a press also cancels the two things it quietly did:
  moving focus, and delivering a plain click. A press on the background now
  moves focus to the diagram, and one that never travels is treated as the
  click it is rather than an empty selection box.

### Changed

- The **paper** theme is warm all the way through, not a cream background with
  cool ink. Every connector in every notation was drawn in the blue-grey the
  default light theme uses, so a page that had been given warm stock and
  brown-black text was still wired together in a colour from another palette —
  and at 3.46:1 the line was faint on top of being wrong. The ink is warm and
  darker now (5.29:1), boxes are printed on the sheet instead of floating
  above it as white stickers, the role and shape fills are mixed for cream
  rather than borrowed from the cool page they were mixed for, the corners are
  cut tighter, and the accent — buttons, focus rings, selection, the gantt's
  critical path — is a deep sienna, because violet is the one mark that cannot
  be made on paper.

- The theme follows your system unless you tell it otherwise: **light** on a
  machine set to light, **high contrast** on one set to dark. Before, everyone
  landed on high contrast — so a reader who had told their machine they want
  light surfaces met a near-black page and no reason to suspect a picker
  existed. It is resolved before the first paint, so there is no flash of the
  wrong palette, and it keeps following: change the system setting and the page
  moves with it, with the tab open or on the next visit.

- The site's search result and link preview say what the site is. The title
  read "beautiful C4 and sequence diagram editor" — two notations out of six,
  so a search for a flowchart, a use case, an ER diagram or a data dictionary
  found a title saying arch-lab does not draw one. It now reads "architecture
  diagrams built to be presented", and the social card's headline is
  the home page's own promise ("Architecture diagrams you can present")
  instead of the retired "that survive review". The six notations are still
  named where there is room for them: the home page, the structured data,
  `/llms.txt` and the playground's own description.

- Share, Export and Immersive now sit **under** the diagram on the playground,
  not above it, for all six notations. The diagram gets the top of its pane —
  which is what you came for, and what a phone was spending on a row of
  buttons — and the controls read as its footer. Their menus open upward. The
  Hide button and the canvas-state word stay above the diagram, where they
  were: they are about the pane, not the drawing.

- Immersive mode now hides what it says it hides, on every notation. A C4
  diagram drops the model description — a line that was truncated mid-sentence
  anyway — and the gesture hint over the canvas. A sequence, flowchart,
  use-case, ER or data-dictionary diagram drops the row above the diagram and,
  on a sequence, both rows below it: a sequence diagram embedded in another
  canvas had five bands of chrome around it and now has one. The title, the
  controls, the padlock and the zoom pill all stay.

- The read-only sentence on a locked sequence canvas pointed at a control that
  had moved: it said "press Edit above" long after the lock became a padlock on
  the diagram's top right. It now names the padlock.

- The sequence canvas no longer keeps its help permanently on screen. Two rows
  of prose under the diagram — a paragraph on reading it and a strip of ten
  editing gestures — become one row and one button, **How to read and edit this
  diagram**, opening a panel with both. Nothing was cut: each gesture's full
  instruction is visible text there, where it used to be hover-only, and a
  locked canvas says so in the panel instead of spending a row on it. The
  page's "What you can do on the canvas" summary and the feature tour are
  unchanged.

- The minimap and the zoom controls now share the bottom-right corner of every
  canvas, with the map docked above the controls that drive it. Five canvases
  moved their zoom pill from the bottom left; the ER and data-dictionary
  viewers already sat there. The drag-mode toggle keeps the bottom-left corner
  on its own.

- The minimap is off until asked for. A map button at the left of the zoom pill
  — or **M** — shows and hides it on the two C4 canvases, so a diagram opens
  with nothing on it but the diagram. The choice is not remembered: every visit
  starts clean.

- The canvas lock catches the light while it holds. A soft highlight now rakes
  across the locked padlock every few seconds — a gloss passing over a polished
  surface — so the locked state reads at the edge of vision while you present
  rather than only when you look at it. The sweep crosses in about a third of
  its cycle and the button rests for the remainder, so it glints rather than
  moves constantly, and it appears only while locked: a canvas you are editing
  has no moving chrome at all. It is a sweep rather than a flash, well under
  the rate that would make it a hazard, and reduced motion gets the still lit
  face with no sweep at all.

- The live page's header is one line again, leaving more of the window for
  the diagram. The opening paragraph no longer lists the six notations and
  three formats — the page detects both from whatever you paste — and the two
  separate disclosure links have become one, covering the canvas gestures and
  how the formats relate. The privacy promise is made once rather than twice.

- The live page calls itself one thing. The heading now reads "Diagram
  playground", matching the browser tab, where it used to say "Write your own
  diagram" and give the page a third name alongside its title and its URL.

- The Mermaid conversion caveat for C4 models now also says that an
  undirected or dashed relationship comes back as a plain arrow. The loss is
  not new — the caveat now names it, because the relationship editor refuses
  a Mermaid pane on the strength of it.

- The `/live` intro is a couple of lines again. The gestures it used to list in
  one long sentence now sit in a "What you can do on the canvas" disclosure,
  built from the capability grid itself — so a new gesture reaches the page by
  being added where it is built. How `.alab`, JSON and Mermaid relate moved into
  its own disclosure beside it.
- The canvas lock wears a gradient that reads as sealed when locked and settles
  almost flat while the diagram is editable.

- The canvas padlock answers a press with a short physical gesture — locking
  clicks the closed padlock shut, unlocking springs the open one free — and
  holds still otherwise, including for reduced-motion readers and on first
  arrival at a locked diagram.

- The canvas lock wears keyhole padlocks now — open while the diagram is
  editable, closed while it is locked — on both the C4 and the sequence
  canvas, which share the one control.

- **Dragging on an editable C4 canvas now draws a selection box instead of
  panning; a Select / Pan toggle beside the zoom controls hands the drag back
  to panning.** Drag-to-select is the drawing-tool convention and is what
  makes the lasso reachable without a modifier; the pan is an explicit mode
  rather than a held key, so it works the same whatever has keyboard focus
  and on touch, where there is no key to hold. Select is the default, the
  pane's cursor follows the mode, and the canvas heading names both halves.
  A locked or read-only canvas is unaffected: it shows no toggle and has no
  selection to draw, so dragging simply pans there — which is what every
  shared link opens as.

### Added

- Relationships can be drawn on the editable C4 canvas. Every element grows a
  connect handle at its top right: drag it onto another element to relate the
  two — a preview line says the whole way whether the release relates, warns
  of an already-related pair, or cancels — or click it for a menu of the
  diagram's elements plus the level's node types, so "a new element this one
  talks to" lands as one change: the declaration and the relationship
  together, undone by a single Cmd/Ctrl + Z. Already-related pairs may be
  connected again (the new line draws beside the old one); an element never
  connects to itself, and `^ref` placeholders connect like anything else. The
  Mermaid pane refuses the gesture: Mermaid C4 holds a single diagram and
  gives a relationship no id, so the edit would be lost on the round trip.

- A freshly added child diagram can be entered from the canvas immediately:
  nesting an element now shows its zoom chip while the child is still empty
  (wearing "empty" instead of a count), on the editable canvas only — a
  read-only canvas still hides empty children, which are nothing a reader can
  drill into.

- Several C4 elements can be grouped into a boundary in one action: dragging
  on an editable canvas draws a selection box, and releasing it over two
  or more elements opens a compact card offering the diagram's boundaries,
  "None", and a new boundary you name on the spot. The whole grouping lands as
  one change to your text — each member's line gains its `in=`, plus one
  minted `frame` line for a new boundary — so a single Cmd/Ctrl + Z takes the
  entire boundary back out. A lasso over one element just selects it, and
  `^ref` placeholders group like anything else. The Mermaid pane refuses the
  gesture for the reason it refuses the single-element boundary edit: Mermaid
  C4 has nowhere to keep the membership.
- A boundary itself can now be selected on the canvas and renamed: click its
  border or its label band and a card offers the name, written back as a
  patch of that `frame` line alone. Its members keep their membership — the
  boundary's identity in the text does not change with its label.
- A C4 element can now be put inside a boundary from the canvas: the details
  panel's edit form grows a Boundary select offering the diagram's own frames,
  "None", and a new boundary you name on the spot — written as `in=` on the
  element, with the `frame` line minted above the diagram's nodes when the
  boundary is new. Leaving a boundary never deletes the frame line, so a
  boundary you emptied is still there for the next element.
- A C4 element can be given a child diagram from the canvas — the details
  panel offers "Add container/component/code diagram" wherever the level has
  somewhere deeper to go and the element has no child yet, and the drill-down
  the viewer already offered becomes something you can author. A child nobody
  filled can be removed again from the same panel; one that holds anything
  cannot, and says so.
- The Add strip can mirror an element from a level above into the diagram
  you are looking at, as a read-only `^ref` placeholder — so a container
  diagram can show the person or system it talks to without redeclaring it.
  The strip's Reference menu lists each candidate by name and source level,
  offering only ancestors' elements that are legal at this level and not
  already mirrored here; Escape closes the menu without also clearing the
  canvas selection.
- Adding an element or a reference from the Add strip now brings the newcomer
  into view: the canvas pans to centre on it (an instant cut under reduced
  motion) and selects it, so the details panel is already open for the rename
  the announcement suggests — previously the new element could land entirely
  off screen below a tall diagram.

- The details panel's edit form now also changes a C4 element's icon and its
  colour. The icon is picked from the same searchable picker the editor uses
  and lands in your text as `@slug` (clearing it returns the type's default);
  colour offers the document's own coloured tags plus five built-in colours
  measured for legibility on every theme, written as a `#tag` on the element
  and one shared `tagcolor` header line — so ten amber elements cost the
  header one line, and free-form colours remain available by typing a
  `tagcolor` line in the source pane. When an element already wears a
  coloured tag, picking a new colour replaces that tag on the element (the
  form says so before Apply) instead of silently losing the precedence race;
  the header keeps the old colour for other elements. The Mermaid pane
  refuses these edits because Mermaid C4 has no slot for icons or tag
  colours.
- A new element can be added to a C4 diagram from the canvas: an Add strip
  under the breadcrumb offers exactly the node types the diagram's level
  accepts (a context diagram will not offer `container`), and one press writes
  a single new line into your source text, placed on the canvas just below the
  existing diagram so it never lands on top of anything. The node arrives with
  a placeholder name — rename it with the pencil the details panel already
  has — and Cmd/Ctrl + Z with the diagram focused undoes it. The Mermaid pane
  refuses the gesture because Mermaid C4 carries no geometry, so the placement
  would be lost.
- A C4 node's wording — its name, technology and description — can now be
  edited on the canvas: select an element and the details panel grows a pencil
  that opens the three fields. The edit is written into your source text as a
  patch of the node's own lines, so comments and formatting elsewhere in the
  file are untouched, and Cmd/Ctrl + Z with the diagram focused undoes it. The
  Mermaid pane refuses the gesture because Mermaid C4 cannot hold technology on
  people or systems; renaming keeps the node's id stable, so relationships and
  `^ref` lines keep working.
- The MCP server (beta) can now tell an agent which icons exist: a `list_icons`
  tool serves the same icon vocabulary the browser's picker searches — by name,
  slug or alias, filterable by category — where before an agent had to guess a
  slug and an unknown one silently rendered the generic fallback icon. The
  syntax reference's nodes section now points at it, and at the `customicon`
  header line for icons the registry lacks.

- **Every arrow a sequence diagram can draw — all ten of them.** A sequence
  message used to be one of three kinds; it is now two independent choices, a
  line style and a head style, which is the same model Mermaid's arrow table
  is. The full grid, with the three arrows that already existed spelled exactly
  as before:

  |            | no head | arrowhead | cross  | open   | both ends |
  | ---------- | ------- | --------- | ------ | ------ | --------- |
  | **solid**  | `--`    | `->`      | `x>`   | `~>`   | `<->`     |
  | **dotted** | `..`    | `..>`     | `..x>` | `..~>` | `<..>`    |
  - **Grammar.** Seven new tokens. The no-head and both-ends spellings are
    borrowed verbatim from the C4 grammar, which has written `--`, `..`, `<->`
    and `<..>` for the same four drawings since 1.0; `x>` is the cross both
    Mermaid and PlantUML use for a lost message, and `..` is the dotted prefix
    this grammar already used in `..>`.
  - **Canvas.** Five head shapes, each drawn distinctly: the filled triangle, its
    unfilled twin for an open async head, a cross centred on the endpoint for a
    message that never arrives, a head at each end, and nothing at all for a
    plain line. They paint through the same theme tokens the line does, so they
    follow the theme and escalate with the line on focus. A dotted line dashes
    and a solid one carries the travelling comet — decided by the line style
    now, so all five dotted arrows dash rather than only the reply.
  - **Mermaid conversion is lossless in both directions, for all ten.** Import
    used to collapse eight arrows onto three kinds, discarding both the head
    shape and solid-versus-dotted; export wrote one canonical arrow per kind.
    Both now read one table. `<<->>` and `<<-->>` import for the first time —
    they were handled by neither direction and were not refused by name either,
    so a diagram using one failed with an error about its source participant.
  - **Editing.** The details panel has two menus, Line and Head, each acting the
    moment you pick from it.
  - **Everywhere else.** `/syntax` and the MCP syntax reference carry the arrow
    table, generated from the grammar rather than typed out; `validate_sequence`
    counts messages per axis; the VS Code grammar highlights all ten (`~>` had
    never been highlit at all); and the bundled Payment capture example uses all
    five heads where each one says something the others cannot.

  **Not a breaking change for any file you have**, and every existing document
  round-trips byte-identically — `->`, `~>` and `..>` mean and serialize as
  exactly what they did. It **is** forward-incompatible in one direction: a
  document using one of the seven new tokens will be refused, by name and with
  the full token menu, by any older parser.

### Fixed

- Changing a sequence message's arrow style now takes effect when you pick it.
  The From and To menus beside it already did, so the kind menu looked like a
  control that did nothing; every menu in the details panel acts at once, and
  Apply belongs to the typing. A lifeline's kind had the same defect.

### Fixed

- An old `/view` link no longer shows "Opening the playground…" on the way to
  `/live`. The forward now happens while the page is still being parsed instead
  of waiting for the app to load, so there is nothing to read before the address
  changes.

### Fixed

- On a phone, a rail folded on a wider screen no longer hides the editor with no
  way back. The remembered fold now applies only at the widths that render a
  control to undo it.
- An old `/view` link carrying a query now keeps it. `/view?e=atlas-shop`
  forwarded to `/live` with the example id dropped, so the reader arrived at the
  seed rather than the diagram they asked for; `?e=` and `?d=` now travel with
  the fragment, merged with whatever the alias itself sets.

### Changed

- The canvas lock changed shape and moved. It is now an icon-only padlock at
  the diagram's own top-right corner — open while the canvas is editable,
  closed while it is locked — instead of the labelled pencil/padlock button in
  the strip above the canvas. Hovering it says what pressing will do, the
  strip still names the state in words ("Read-only" / "Editable"), and on the
  C4 canvas the lock now stays reachable in immersive mode, where the old
  strip was covered.

- **The playground opens on the diagram, not on the editor.** `/live` rendered
  the source rail expanded on a first visit, so the page showed a monospace
  editor before it showed anything it draws. The rail now starts folded on a
  desktop window, where the canvas takes the whole width; on a narrow one —
  where the panes stack and no fold control is offered — the canvas comes first
  instead, so a phone no longer opens on a screenful of text with the diagram
  below the fold. Both are decided before the page renders, so nothing moves or
  re-fits after it appears.
- **The rail's control now says what is behind it.** Folded, it reads "Edit the
  text" with a tinted border instead of showing an unlabelled panel icon, and it
  keeps that label at every width the rail exists at. The playground tour's
  source step names it too.
- A reader who had already chosen to keep the rail open keeps it open — only the
  never-set case changed meaning, and the fold is still remembered across
  visits.
- **The playground moved from `/view` to `/live`, and the header entry now
  reads "Live".** The page had not only viewed for two releases — the C4 and
  sequence canvases answer a drag and rewrite your source text under you — so
  a URL and a menu item promising a viewer taught a reader the one thing about
  the page that was no longer true. Everything under the old path moved with
  it: `/live`, `/live/c4`, `/live/seq`, `/live/sequence`, `/live/flow`,
  `/live/uc`, `/live/er`, `/live/dict`, the bundled-model viewer at
  `/live/<model>` and every example page at `/live/<kind>/<example>`. New
  share links, from the Share button and from the MCP `create_share_link`
  alike, are minted against `/live`.

  **Nothing you already hold stops working, and this is not a breaking
  change.** `changelog.md` says a renamed route normally bumps the major
  version, so the reasoning is worth stating rather than asserting: every old
  URL is still served. Each `/view` path is a page that forwards to its `/live`
  equivalent **carrying the query string and the URL fragment with it**, which
  is what makes the difference — a share link's whole document lives in the
  fragment, the fragment never reaches a server, and so a server redirect
  would have delivered `/live` an empty document. Forwarding in the browser
  keeps the payload. A retired path also keeps a preview card, so a `/view#m=…`
  link already pasted in a review still previews as a diagram rather than as
  this product's landing page. What you lose is one client-side hop on an old
  link; what would have been breaking is a 404 or a dropped document, and
  neither happens.

  The retired paths are `noindex` and name `/live` as canonical, so search
  consolidates on the new URL rather than ranking a trampoline against the page
  it forwards to.

- The "Open in the playground" button on `/validate` and the playground links
  on `/syntax` now go straight to `/live` instead of bouncing through a
  seeded alias, so a click costs no redirect.
- The home page hero is 31 words instead of 136. The list of what each notation
  draws moved to the notation cards, which already name all six in their own
  vocabulary, and the full two-ways-to-edit passage moved down to "How you
  actually use it" — still on the page, just no longer between you and the first
  button.

### Fixed

- Turning step numbering off no longer removes an `autonumber false` line you
  wrote yourself, and no longer moves a flag you had written above a comment
  down below it. Pressing the numbering button twice now leaves the file byte
  for byte where it was, from any of the three states the field has.

### Added

- **The sequence canvas is editable.** Click a message or a lifeline and the
  details panel gains a pencil: a message's label, arrow kind, `[technology]`
  and `desc` detail, and a participant's display name, kind and
  `[technology]`, are all editable in place. Applying a change rewrites only
  that element's own lines in your source text — your comments, blank lines,
  spacing and any field you wrote out that canonical form omits at its default
  survive untouched.
- **Add a message with a button and two clicks.** `+` in the canvas strip arms
  the gesture; click the sending lifeline, then the receiving one, and one line
  is inserted after the focused step (or at the end of the flow when nothing is
  focused). A dashed rule shows where it will land, the lifelines are tab
  stops so the mouse is not the only route, and Escape cancels. Exactly one
  line is added and nothing else in the file is renormalised.
- **Move an arrow to different lifelines.** The message editor carries From and
  To menus listing the diagram's own lifelines by name, and changing either one
  moves the arrow straight away. "Repoint on the canvas" is still there beside
  them: it arms a two-click lifeline picker, which is the quicker route at the
  far end of a long flow. Only the message's declaration line changes; its
  `desc` and any `!` lines come back byte-identical.
- **Remove a message or a lifeline.** The details panel gains a Remove control
  for whatever is focused. A message goes with its `desc` and `!` continuation
  lines and nothing else — a note beside it is kept, not deleted with it, and
  later `autonumber` steps renumber as they should. There is no confirmation
  step because Cmd/Ctrl + Z with the diagram focused brings it back.
- **Add a lifeline.** The figure button beside `+` in the canvas strip appends
  a placeholder lifeline at the end of the order, ready to rename in the
  details panel. It lands outside any `box`, and it works on a document that
  declares no lifelines at all.
- Two removals are refused rather than allowed to break your file, and both say
  why: a lifeline that messages or notes still point at names how many (delete
  those first), or that it is the only member of a `box`; and a message
  carrying an activation `+`/`-` says so, because removing or moving one end of
  an unpaired flag changes a bar rows away from where you pressed. Take the
  flag off in the source pane first.
- Every gesture shares the canvas lock and the canvas undo ring with the C4
  canvas: locking the diagram removes the editing controls entirely, and
  Cmd/Ctrl + Z with the diagram focused steps back through canvas edits.
- **Number the steps from the canvas.** The numbered-list icon in the canvas
  strip turns `autonumber` on and off without opening the source pane. Turning
  it on writes one line at the head of the block, past any comment you opened
  it with; turning it off removes that line rather than writing
  `autonumber false`, so switching it on and back off leaves your file exactly
  as it was. An explicit `autonumber false` you typed yourself is replaced when
  you turn numbering on, and does not come back when you turn it off again.
- **Drag a message to move it in time, or a lifeline card to move its column.**
  A sequence diagram has no coordinates, so this is a reorder rather than a
  move: the element you drop takes a neighbour's place in the order, and the
  layout re-solves around it. The dragged element dims, a dashed rule marks the
  row or column it will land in, and the rule only ever appears on a slot the
  edit will accept — so a drop cannot end in a refusal. Dragging bare canvas
  still pans the view, and a drag that moved no longer also selects what it
  moved. Only the two elements that traded places change in your source text;
  a message's `desc` and `!` lines travel with it, byte for byte, and comments,
  blank lines and everything between them stay exactly where you put them.
  Dragging a step down and back up leaves the file unchanged.
- **Reorder from the keyboard, one slot per press.** With a step focused,
  `Alt` + `↑`/`↓` moves it earlier or later; with a lifeline focused,
  `Alt` + `←`/`→` moves its column. This is the precise route — a press is
  counted where a drag is aimed — and it produces byte-identical text to the
  equivalent drag.
- Reordering is refused, with a reason, wherever it would change more than the
  order: across a note (a note is anchored by where it sits, so a message
  crossing it would re-aim your prose), across a fragment (that would change
  which branch the step is inside), past a message carrying an activation
  `+`/`-`, and across a `box` boundary — a box brackets a run of neighbouring
  lifelines, and the sentence names the box. Nothing can be reordered while
  lifelines are folded, because the rows and columns on screen are renumbered
  over what is visible; the affordance disappears rather than misfiring.
- **A mouse guide under the canvas.** While editing is on, a row under the
  diagram carries one compact affordance per gesture — the glyph its real
  control wears, plus two or three words. The full instruction is the item's
  accessible name and its hover text, and the viewer's tour card still reads
  the whole list as prose. It replaces the single long sentence that was there
  before, which was a paragraph doing a toolbar's job.
- **The site now says a diagram is edited two ways.** The home page hero, the
  `/view` page title and description, `/llms.txt`, `/llms-full.txt` and a new
  `/faq` answer all carry one sentence: every notation is edited as source
  text, two of them are also editable on the canvas, a C4 node drags to a
  position while a sequence message or lifeline drags into a new order. It is
  the same wording on all five surfaces, assembled from the table that decides
  which canvas offers what — so it cannot describe a capability the app does
  not have. Until now no page outside the playground mentioned the canvas at
  all, and the two plain-text documents an assistant reads first did not
  contain the word.
- **Each notation card on the home page says how that kind is edited** — "text"
  or "text or canvas" — so the answer to "can I drag this one" is on the page
  that ranks rather than only inside the app.

### Changed

- **The canvas now starts locked, and the lock's button offers "Edit" instead
  of reporting "Locked".** Editable used to be the default, which was right
  when the only canvas gesture was nudging a C4 box; the canvas can now create,
  remove, repoint, rename and reorder, and the common visit is reading a
  diagram somebody sent. A locked canvas shows "Read-only" beside a pencil
  button labelled Edit — one click turns everything on, and the button becomes
  Lock. Not a breaking change: your saved choice is kept, so if you ever
  pressed Editable you still get an editable canvas, and if you pressed Locked
  nothing changes. Only readers who never touched the control see a different
  default, and no file, link or route is affected.
- The share-link notice above the source pane is now one line — "Share link —
  nothing uploaded, nothing stored." — with how a share link carries the
  document folded away behind it, next to a link to the full answer in `/faq`.
  It was a three-sentence card, which is interesting exactly once and was above
  the pane on every visit.
- The guide's caveat now says what dragging actually does, which changed under
  it: dragging an element reorders it, dragging bare canvas pans, and nothing
  here is positioned — a dragged element takes a neighbour's place rather than
  staying where you drop it. `/faq`'s "Why can't I drag my ER diagram?" answer
  says the same, and now distinguishes a sequence diagram (no coordinates, but
  an order) from the four kinds that solve their layout outright.
- A sequence document's "cannot be dragged" message now names the edit it
  _does_ offer instead of being a dead end. A Mermaid `sequenceDiagram` pane
  refuses these edits by name: Mermaid cannot hold a message's `desc` or
  `[technology]`, so the change would be lost on the next round trip — switch
  the pane to `.alab` to edit on the canvas.
- The playground's own description of the canvas now names what you can do to a
  sequence diagram on it — add, edit, repoint, number, remove — rather than only
  that it is editable. The viewer's tour card says the same.
- **The site description names six notations instead of four, and says the
  canvas is editable.** It listed C4, sequence, flowchart and use case — two
  short, from before ER diagrams and data dictionaries shipped, with no room
  inside the 160 characters a search result shows to add them. The count
  replaces the list, which bought the space for the editing claim; the six
  names are still on the home page, in its structured data and in `/llms.txt`.
  The `README`, `/demo`, both social cards and three `/faq` answers said "four
  kinds" for the same reason and now do not.
- The `/view` page is titled "write the text or edit the canvas" rather than
  "write it, see it rendered live", which described a viewer. Its description
  names the two notations you can edit on the canvas.
- The social card for `/` and for `/view` — the card every share link previews
  with — no longer lists four of the six notations. Both name the count and the
  two ways in.
- **An armed insert or repoint now tells you on screen what to click next.** It
  only ever said so to a screen reader, so pressing "Repoint on the canvas"
  looked like a control that closed the editor and did nothing. A prompt now
  appears over the diagram naming the click you owe and that Escape cancels,
  and it is the same sentence the announcement carries. It never appears in an
  exported SVG, PNG or GIF frame.

### Fixed

- **A canvas edit no longer deletes the comments in your `.alab` file.** Since
  the editable canvas shipped, one drag rewrote the whole document from the
  model — and the canonical form the writer emits has no `//` comment lines, so
  every comment in the file was gone on the first gesture. A drag or a Delete
  now patches only the lines it is about, leaving comments, your own blank
  lines and spacing, and any field you wrote out that canonical form omits at
  its default, exactly as you typed them.
- A drag while the source pane holds arch-lab JSON, or text that has not
  parsed yet, still rewrites the whole document — there is no line to patch in
  either case. Nothing is lost in the JSON pane, which has no comments.

## [2.0.0] - 2026-08-23

**This release contains a breaking change and bumps the MAJOR version:
`/editor` no longer serves its own page.** See "Removed" below. The document
formats are untouched — every `.alab` file and every share link that worked
before works unchanged.

Two new document types besides. Neither changes an existing document: every
`.alab` file, share link and route that worked before works unchanged, and the
new grammars are refused by the old parsers with a message naming the right
one.

### Removed — BREAKING

- **`/editor` is retired.** The URL still opens: it is now a client-side
  forwarding alias for `/view` that carries any `#m=` share payload across
  intact, so an `/editor#m=…` link you are holding still shows its diagram.
  What is gone is `/editor` as a page of its own — the palette, the inspector,
  drill-down authoring, `^ref` placeholders, file open/save and drafts are not
  reachable from any route. A route that links were minted against has been
  retired, which is what makes this a major bump rather than a minor one.
  Bookmarks and links keep working; a bookmark to the authoring surface itself
  does not.

### Added — editing on the canvas

Live. It shipped behind a flag, which was turned on in the same release.

- The C4 canvas on `/view` can be edited directly: select an element, drag it to
  move it, nudge it with the arrow keys, or press Delete to remove it along with
  every relationship touching it.
- Every change is written back into the source text as one edit per gesture, so
  a drag shows up in a pull request as one changed line. A node returned to
  where the default layout would have put it leaves no trace in the file at all.
- Undo for canvas changes, with the diagram focused. Typing in the source pane
  keeps your browser's own undo — the two histories are deliberately separate.
- A lock in the canvas strip, remembered per browser, for presenting: it makes
  the diagram read-only so a drag that starts on an element cannot move it.
  Editable is the default.
- **C4 only, and this is a property of the notations rather than a gap.**
  Sequence, flowchart, use-case, ER and data-dictionary diagrams work their
  layout out from the text, so there is no position in those grammars to write a
  drag into. No lock appears on them, and `/faq` answers the question directly.

### Changed

- The playground's heading no longer carries a "live editor" badge, and the
  navbar no longer carries an Editor entry — there is one place to open a
  diagram, not two.
- The viewer's "Edit this diagram" link hands its model to `/view` instead of
  `/editor`, and is hidden on a page whose canvas is already editable.
- `/editor` gained a social card. Links to it previewed as the product's
  landing page rather than as the diagram inside the link.

### Added — flowcharts

- A `flowchart` document type: `archlab 1.0 flowchart`, with terminator, step,
  decision, io and call shapes, guard-labelled branches, loops, and `group`
  clusters. Open one at `/view?d=flow`.
- Mermaid `flowchart` and `graph` import, in all four directions, and Mermaid
  export. Shapes with no arch-lab counterpart are refused by name rather than
  silently approximated.
- Rank-based layout with orthogonal routing: loops return as a hooked arrow
  beside the column they leave, and a label never sits on a line.
- An entrance that traces the flow rank by rank, an ambient pulse that retraces
  it at rest, and GIF export of the trace. Both obey the app-wide idle-motion
  toggle and `prefers-reduced-motion`.
- SVG and PNG export, share links, and six shape colours distinct in every
  theme.

### Added — use-case diagrams

- A `usecase` document type: `archlab 1.0 usecase`, with actors, use cases,
  a system `boundary`, undirected associations, `«include»` / `«extend»`
  dependencies and generalizations. Open one at `/view?d=uc`.
- Mermaid import for the actor/use-case convention — circle actors, stadium use
  cases, a `subgraph` boundary. A document that is really a flowchart keeps its
  flowchart reading.
- Layout that places actors outside the boundary in columns and sizes each
  ellipse so its label fits the curve.
- The grammar refuses what the diagram cannot mean: an actor inside the
  boundary, an actor–actor association, a mixed-kind generalization.

### Added — ER diagrams

- An `er` document type: `archlab 1.0 er`, with entities carrying their columns
  (name, type, and `pk` / `fk` / `uk` key roles), and crow's-foot cardinality at
  both ends of every relationship. Open one at `/view?d=er`.
- **Two-way, total Mermaid conversion** — the only kind with one. Mermaid has a
  real `erDiagram`, so both cardinalities, the solid/dashed line and every
  column with its type, key roles and comment survive in both directions. Only
  metadata is dropped, and a SQL type Mermaid cannot spell is substituted rather
  than emitted verbatim.
- Layout in columns by dependency depth: parents left, the tables that exist
  only because something else does on the right. Cycles are ordinary in a
  schema, so two tables referencing each other simply share a column.
- Click a table to see what it joins, or a relationship to read its cardinality
  in words — "exactly one customer places zero or more orders" — with the
  solid/dashed distinction spelled out. Clicking the canvas clears it.
- `validate_er` and `format_er` on the MCP server, reporting what a parse
  cannot see: foreign-key columns with no relationship line saying what they
  reference, tables with no primary key, tables joined to nothing, self-joins.
- Share links, SVG and PNG export, two bundled examples on `/demo`, and a fifth
  panel in the home page's hero.

### Added — data dictionaries

- A `dict` document type: `archlab 1.0 dict`, with `section` blocks of `field`
  lines carrying a type, the flags `required` / `unique` / `derived` / `pii` /
  `deprecated`, and — the point of the document — what each field MEANS, where
  its value comes from, which values are legal, and an example. Open one at
  `/view?d=dict`.
- It renders as a table, not a diagram: columns sized from their widest cell,
  meanings wrapped rather than truncated, and one shared column grid across
  every section so the document reads as one table with headings in it.
- Mermaid has no dictionary notation, so there is no converter and none was
  invented. The format toggle says so rather than offering an option that
  cannot act.
- `validate_dict` and `format_dict` on the MCP server. Its audit is a COVERAGE
  report rather than a defect list — a dictionary cannot be wrong the way a
  flowchart can, only incomplete — so it leads with how many fields carry a
  description, then names the undescribed and unsourced ones, deprecated fields
  with no replacement named, and every field flagged `pii`.
- Share links, SVG and PNG export, and two bundled examples on `/demo`,
  including an event envelope — no tables, no cardinality — which is the case
  that makes a dictionary a different document from an ER diagram.

### Added — everywhere

- Line numbers on `/validate`'s source pane, which had been left out when
  `/view` and `/syntax` got them — on the one page whose whole output is "line 12,
  column 4".
- The ER and dictionary canvases zoom, and drag to pan, with the same pill,
  the same clamps and the same pinch gesture every other canvas has.
- The home page's hero cycles all six notations.
- Export is one menu across every kind now: Copy PNG, Download PNG and
  Download SVG, with a single sharpness axis, so the two new kinds do not
  export differently from the four older ones.
- A 404 page. It leads with the bundled examples rather than the home page,
  because most 404s here are a link to a diagram id that has been renamed.

- `validate_flowchart`, `format_flowchart`, `validate_usecase` and
  `format_usecase` on the MCP server, each reporting the defects a parse cannot
  see — unguarded decisions, unreachable steps, actors that can do nothing,
  `include` cycles. `create_share_link` now accepts all four document kinds.
- Bundled examples of both kinds on `/demo`, with crawlable read-only pages.
- `Flowchart` and `Use case` starters in the playground's "Start from" row.
- A home page section naming each of the four notations, every one linking to a
  worked example in the playground.
- The hero diagram now appears on phones and tablets, under the headline and
  button rather than beside them. It was desktop-only, so every narrow viewport
  opened on a headline and a button with nothing to look at.
- A second "Open a live diagram" button at the foot of the home page, so the
  page's one action is in reach for a reader who scrolled all the way through.
- An `/faq` page answering the questions the site had nowhere to answer: how
  text diagrams compare to Mermaid, what leaves your browser, everything a
  document exports to, how a share link works with nothing stored, and what an
  agent is allowed to do over MCP. Linked from the footer and the 404, listed in
  `/llms.txt`, and marked up as `FAQPage` so an assistant can quote a single
  answer.

### Changed

- The dark theme — the default — is a dark grey (`#1c1e24`) rather than a
  near-black with a violet cast. The canvas, node fills, borders and edges were
  re-solved around the new ground, so every measured contrast pair still clears
  its minimum, and the social card matches the page a click lands on. Brand
  colour is unchanged.
- **The default theme is now High contrast**, not Dark. It separates by outline
  rather than by fill, so the first thing a visitor sees is the most legible
  arrangement the app draws. Every other theme, Dark included, is one click away
  in the picker.
- The social share image and the phone's browser-chrome colour follow the default
  theme rather than being hand-maintained beside it.
- The navbar's background fades out downward instead of being a flat tint that
  ends at a rule, so the row reads as part of the page rather than a bar sitting
  on it.
- The home page's background is a field of dots that reacts to the pointer —
  dots take the accent colour near the cursor, scatter with inertia under a fast
  sweep, and ripple away from a click. It holds still for anyone who has reduced
  motion set or the idle-motion toggle off, and the resting field is what a
  no-JS reader gets.
- The home page's hero cycles through all four document kinds instead of two,
  each drawn as a real miniature of its own notation.
- The site described itself as a C4-and-sequence tool everywhere it is quoted —
  page titles, meta descriptions, the social card, `/llms.txt` and the
  structured data. All of them now name all four kinds, so a search result and
  an assistant's answer list what the product actually draws.
- The page title leads with what the project is for rather than a feature list:
  "beautiful C4 and sequence diagram editor" in place of "C4, sequence and
  flowchart editor". Still under the ~60 characters a search result shows, and
  all four kinds are still named in the description and the structured data.
- `/mcp` has a social card of its own — the client, the endpoint and three tool
  calls with the verdict each comes back with. Links to the connect guide used
  to preview with the landing page's card, which advertised diagrams to readers
  looking for a server.
- The `/view` card names all four document kinds and no longer draws a C4 stack.
  Every share link previews through this one route, so a shared flowchart or
  use-case diagram was previewing as an advert for C4.
- `/demo` rows are clickable end to end. The whole row opens the example in the
  playground, says so in words, and the read-only page beside it is a padded
  target rather than a line of 12px text.
- `/demo`'s four kind headings are real headings, each with the one line that
  says what the kind is for — the same sentence the playground's starter
  buttons use. Long example descriptions are clamped to two lines so the index
  stays scannable.

### Removed

- The home page's "A diagram you can talk through" section. Presentation is
  still the selling point; the hero above it now animates four real diagrams and
  the headline already said it, so the section argued a settled point across
  half a screen while the page never once said in prose which kinds it draws.
  That sentence is what took its place.

### Fixed

- The home page's MCP section ran off the side of a phone screen — the heading,
  the paragraph and both buttons clipped, not just the install command. The
  command is one unbreakable line and it was widening the whole section instead
  of scrolling inside its own block.
- `/demo` invited a click across the whole row and only the title was a link,
  so clicking an example's description, its counts or the space beside its name
  did nothing.
- `/demo` ignored `prefers-reduced-motion`: its rows slid up under a staggered
  delay for everyone. They now appear at rest for anyone who has asked the OS
  for stillness.
- The home page's use-case miniature drew its system boundary as a near-black
  slab on the Dark theme, so the loudest edge on the card belonged to the one
  shape that is meant to be background. The boundary is now the same soft wash
  the real use-case renderer gives it.
- Non-Latin labels could lose a combining mark when a long word was split to
  wrap. Text now breaks on grapheme clusters, which also fixes Thai labels in
  C4 and sequence diagrams.

## [1.0.1] - 2026-08-16

### Changed

- `/mcp` is now titled and headed "An MCP server for architecture diagrams".
  It previously read "Use arch-lab from your AI agent", which names the page
  only to someone who already knows what arch-lab is — not the reader arriving
  from a search result or from an agent's answer.

### Fixed

- `/editor`'s meta description was 232 characters, 72 past the point a search
  result truncates, so its tail was written for nobody. It is now 141.

## [1.0.0] - 2026-08-16

The first tagged release. Everything below shipped between the initial commit on
26 July 2026 and this tag; there were no earlier releases, so this entry covers
the whole history rather than a diff against a predecessor.

Two document types are stable and in real use — C4 models and UML-style sequence
diagrams — along with the `.alab` text format, the viewer, the editor, share
links, and the MCP server.

### The `.alab` format

- A lossless plain-text format that mirrors the JSON model one-to-one, so a
  diagram round-trips through text without losing information.
- Ref names derivable from the element they point at, rather than restated.
- Two-way conversion with Mermaid C4, and `.alab` as the default format on the
  view route with JSON opt-in.
- A syntax reference page, and a VS Code extension providing grammar and
  highlighting for `.alab` files.

### C4 models

- Canvas rendering with drill-down navigation, an element detail panel, and
  relationships anchored to the facing side of each node.
- C4 notation conformance, grouping frames, and editor boundaries.
- A role-coloured node palette with a lit gradient and one-shot entrance motion.
- Layout derived from the relationships when geometry is omitted, instead of
  falling back to a grid.
- Connector selection that flows a gradient current along the highlighted path.
- An icon registry of hand-authored monochrome marks, served in two styles from
  a single source.

### Sequence diagrams

- A second document type end to end: parser, canvas, validation, and export.
- Detail taken off the wire, wrapped notes, and a title rendered on the canvas
  with a length guide.
- Every Mermaid sequence block drawn for real, with two-way `.alab` ⇄ Mermaid
  conversion.
- A resizable workbench layout, and an immersive mode that enlarges the diagram.

### Editor

- Editor mode with a live editable `.alab` pane beside the canvas.
- Local persistence, draft recovery, open and save as `.alab` or JSON, and JSON
  export.
- Model renaming from the breadcrumb, shortcut discovery, and a full-height
  canvas.
- Usable below the `xl` breakpoint — the text pane no longer breaks the layout.

### Viewer and sharing

- A canvas-first view mode, immersive by default, with camera controls and an
  "Edit this diagram" path back into the editor.
- Share a model by link with the model encoded in the link itself, signed with
  an expiry.
- Honest length tiers on share links, replacing an inherited 2000-character
  refusal that was not real.
- Diagram export as an image, multi-diagram export, and copy to clipboard as
  PNG.
- One playground page, seeded by a query parameter.

### MCP server

- `.alab` served over the Model Context Protocol at `/api/mcp`, documented at
  `/mcp`, and marked beta from a single constant.
- Frame awareness, a derived section list, setup for more clients, and the
  grammar published as a skill.

### Site

- A landing page and navbar written for someone who has not seen the product
  before.
- The `/validate` model checker, reachable from the navbar.
- Search indexability: robots, sitemap, OG image, JSON-LD, and canonicals.
- Six themes — dark-first, plus two light themes, one of them liquid glass —
  behind a picker.

### Fixed

Notable fixes that changed observable behaviour:

- Two runaway render loops in the editor: the canvas change-echo, and
  rubber-band marquee selection.
- A share link that would not open took over the whole page.
- Immersive mode on sequence diagrams hid the diagram it was meant to enlarge.
- The tab icon was unparseable XML, so browsers drew their own globe instead.
- Sequence participant names are anchored rather than measured.
- `background-clip: text` sliced the final glyph of the hero headline.

[2.0.0]: https://github.com/raksitnongbua/arch-lab/releases/tag/v2.0.0
[1.0.1]: https://github.com/raksitnongbua/arch-lab/releases/tag/v1.0.1
[1.0.0]: https://github.com/raksitnongbua/arch-lab/releases/tag/v1.0.0
