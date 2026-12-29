# CIN Lens — Corporate identity intelligence
A responsive, dependency-free browser app for Indian CIN and LLPIN batch format validation. Independent FileSure recruitment submission; not an official FileSure or MCA product.

## Run and deploy
Open index.html directly, or run `python -m http.server 8000` from this directory and open http://localhost:8000. No API keys or build step. Test with `node --test test.cjs` (Node 18+).
For free hosting: upload the extracted folder containing index.html to https://app.netlify.com/drop (sign in if asked). Alternatively create a GitHub repository, upload this directory's contents, then Settings > Pages > Deploy from branch > main / root. Vercel: import the repository, framework Other, no build command, output directory `.`. Verify the public URL on desktop/mobile before submission. No live URL has been created in this session.

## Architecture
`index.html` semantic UI → `app.js` input, filtering, pagination, CSV export → `engine.js` pure deterministic functions → lookup dictionaries and positional rules. Input never leaves browser; no backend, trackers, runtime AI, or dependency supply-chain risk. All user content is rendered via textContent, CSV formula prefixes are escaped, and input size is bounded. O(n) validation, 25 visible records per page. Blank lines skipped with original line numbers retained; duplicates preserved and flagged; lower case and outer whitespace normalized with notes. No speculative auto-corrections.

## Research and policy
- MCA metadata: https://www.mcacdm.nic.in/docs/metadata.pdf — 21-character CIN segmentation.
- Delhi government ASI manual: https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_manual_2022-23.pdf — ownership code meanings.
- FIU India reporting manual: https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf — positional validation and legal codes. FLC definition conflicts with ASI, explicitly flagged.
- State code and format cross-reference: https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/
- LLP format reference: https://www.taxaj.com/learn/how-to-read-certificate-of-incorporation-cin-explained/
- Official lookup: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html and https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html

Validity is format validity under supported rules, not existence, current listing, or active status. No authoritative exhaustive MCA state/type dictionary or NIC dataset is bundled. Alternate state codes are accepted with caveats; historical codes retained. 1800–current year is a deliberately broad plausibility heuristic, not statutory cutoff. NIC and serial checked for numeric shape, not assigned values. LLPIN state/year/industry not encoded, listing not applicable. Unusual listed-private or pre-2014 OPC combinations warn rather than reject. Examples are illustrative, not registry verified. Missing hyphen remains invalid even when a likely correction is shown.

## AI steering evidence
User brief: build a polished, mobile-ready bulk CIN/LLPIN decoder for professional users, assessed on AI steering, architecture, functionality, presentation and design. Assistant design decisions: research before coding; separate decoding from registry verification; deterministic rules rather than LLM guesses; no data transmission; position-specific diagnostics; input normalization with disclosure; pagination; test invalid and oversized input; prepare static deployment. The actual interaction and these decisions may be included in the submission. Do not claim additional prompt iterations or testing that did not occur. Candidate should review and run the project, explain tradeoffs, and document their own subsequent changes.

## Test evidence
`node --test test.cjs`: 26 tests passed in this environment. Covers decoded fields, malformed values, multiple errors, normalization, duplicate detection, 10,000 records, caps, and CSV injection. Browser/device visual checks and public deployment are still to be verified.

## V2.0 — Professional light workspace
- Neutral off-white background, forest-green actions, compact responsive navigation and expandable result rows.
- Live single-identifier feedback; batch validation remains explicit.
- Entity and state filters, sorting, limited rule-based natural language filters (recognized rules are displayed; no AI service).
- Four analytics views, deduplicated by normalized identifier; counts are based on format-valid entries only.
- Compare up to four results, copy valid unique identifiers, CSV export (all batch entries), print/PDF via browser (current filtered page only).
- Session history by default; explicit opt-in to save up to 10 recent summaries locally and restore saved inputs of up to 100,000 characters. Turning off history storage deletes persisted data.
- No live MCA verification or authoritative industry-code dictionary. TXT/CSV import expects one identifier per line, not arbitrary spreadsheets.

### Testing
Node validation suite: 26/26 passing. Chromium smoke test using HTML loaded into the browser: sample batch, charts, comparison, smart and entity filters, mobile width (390px), clear, and no JavaScript runtime errors. Physical-device, accessibility and cross-browser audits remain outstanding.

## V3.0 audit workbench
Adds CSV column selection (quoted CSV support), explicit LLPIN separator repair, error frequency and normalization review, session-only baseline reconciliation, full-batch printable reports, JSON evidence and searchable supported-code directory. No live registry verification or industry classification database. CSV is supported, not native XLSX. Evidence is a local report, not a signed certificate. Baseline comparison matches normalized strings only, not legal entities across identifier changes. Run `node --test test.cjs audit.test.cjs`. Full browser/device verification remains required. Research references: https://www.mcacdm.nic.in/docs/metadata.pdf and https://mcacdm.nic.in/company-master-details .

UI update: left three-dot navigation opens an accessible native dialog; browser interaction not re-tested.

### Dedicated page navigation
Each sidebar item now opens a separate hash-routed view (`#checker`, `#results`, `#analytics`, `#compare`, `#audit`, `#history`, `#guide`). Only the selected view is displayed. Successful validation opens Results automatically; the current batch and comparisons stay in memory during navigation. Reloading clears the active batch unless restored from opt-in history. No identifiers are included in the route URL. This is a client-side routed static application, not seven independent HTML documents.

Validation and audit tests passed; browser navigation checks were attempted but Chromium blocked navigation by administrator policy. JavaScript syntax was checked.

### Inline diagnostic upgrade
Invalid results show red character highlighting and an issue count by default. Expand the result using its arrow to reveal received values, expected rules and one-based positions. Length errors do not guess missing character locations. The same explanations flow into exported reports.

### Appearance
Light theme is the default. Header toggle switches all pages to dark mode; preference persists locally when storage is available. Print output remains light.

### Reference learning centre
Six chapters, interactive segment decoder, CIN vs LLPIN comparison, searchable supported-code directory, eight engine-driven error examples, independent practice sandbox, knowledge check, FAQ and source links. Both themes inherit existing design tokens. No changes to validation rules. Node unit tests and guide JavaScript syntax passed; browser interaction testing not completed.

### Navigation refinement
The visible Menu label is removed; the three-dot icon retains its accessible name and 44px target.

### Contextual dialogs update
Native accessible modal dialogs provide input help, a decoded identity card, and confirmation before clearing history or batches, replacing input from examples/files/history, or changing a reconciliation baseline. Existing expandable error details remain collapsed by default. Both themes supported. Tests: 37/37 engine and audit tests pass; syntax checks pass. Browser smoke testing attempted, but Chromium blocked navigation by administrator policy, so interactive verification is pending.

## Professional edition (V4)

New dedicated routes: Document extraction, Correction review, Report builder, Collections and Industry reference. Existing pages and theme preferences remain. All validation is deterministic; no AI service is needed. The command palette opens with Ctrl/Command+K. Alt+V validates, Alt+I opens imports, Alt+E exports CSV (outside text inputs).

### Feature boundaries and architecture decisions
- `pro-core.js`: pure extraction, bounded one-character similarity, year-based age, safe LLPIN formatting fixes, and NIC 2008 division hints. A CIN can contain a historical classification, so a two-digit division hint is not an exact five-digit match. Users may load their own trusted two-column exact-code reference CSV. References: https://www.mospi.gov.in/nic-2008-codefinder ; https://www.mospi.gov.in/nic-2025-codefinder ; https://www.mcacdm.nic.in/docs/metadata.pdf .
- `workbook.js`: bounded OOXML ZIP reader/writer, supports common .xlsx worksheets with inline or shared strings, stored/deflate members, up to 200 columns and 10,001 physical rows per sheet. Formula cells are skipped. Older .xls, encrypted workbooks, unusual sheet paths and ZIP64 are not supported. Export writes text cells, preventing formula execution. Sheet labels show internal worksheet filenames.
- `pro.js`: UI coordination, opt-in collections, local feedback export, review and undo for last formatting correction, custom report preview, JSON and Excel export. Text extraction finds candidate patterns, not every possible malformed identifier. Digital PDF extraction is optional, requires Internet access and explicit permission to load pinned PDF.js from jsDelivr; documents are processed locally. PDF dependency was not available in the test environment, so PDF extraction is unverified. Scanned image OCR is not included. Reports can be printed/saved to PDF in the browser. Quick guide has English, Hindi and Telugu summaries, not a fully translated interface.
- `qr.js`: version 2-L QR encodes only the normalized identifier. No registration or authenticity claim. Sample CIN successfully decoded with OpenCV.
- `api/validate.js`: optional Vercel Node serverless endpoint; POST JSON `{ "identifiers": ["AAA-1234"] }`, max 1,000 entries and 100,000 combined characters. API sends submitted data to the host; browser validator does not call it. No auth or rate limiting beyond payload limits, so add platform rate limits before a high-volume production rollout.
- `manifest.webmanifest`, `sw.js`: installable/offline shell intended for HTTPS deployment. Offline caching and install behavior require hosted-browser verification. PDF optional reader and official registry links require connectivity.
- Official MCA master data verification is a separate manual workflow; no authorised registry API was available. No inferred company names, active status or legal compliance claims.

### AI steering / decisions
User-directed iterations: natural professional light theme; left icon-only three-dot sidebar; dedicated routes rather than a long scrolling dashboard; concise collapsed validation mistakes with expandable exact positions; optional dark mode; interactive reference guide; purposeful confirmation and profile dialogs; advanced professional workflow additions. Implementation deliberately keeps deterministic validation independent of optional reference labels; safe formatting fixes require explicit approval and preserve originals in a correction log. Browser checks exposed an asynchronous route transition in the test script; waiting for the destination view verified navigation correctly. An external PDF library could not be downloaded in the build environment, so support is explicitly conditional and unverified. User should preserve this conversation as the genuine steering record rather than presenting a fabricated prompt history.

### Reproduce and deploy
Run `node --test test.cjs audit.test.cjs pro.test.cjs`. `TEST-RESULTS.txt` contains the actual unit test output. `BROWSER-TESTS.txt` records Chromium checks on the standalone build, including a real XLSX round-trip with openpyxl. Deploy the contents of this folder to Vercel using the Other framework preset; no build or dependency installation needed. The static interface can also be served on any static host (the Vercel API endpoint will not run there). Public deployment, cross-browser accessibility audit, physical-device testing and PDF extraction remain unverified.

## Smart Excel import
Upload XLSX from validator or documents. Recognised CIN/LLPIN headers in the first 20 rows across worksheets are detected; all nonblank identifier values are retained even if invalid. Without recognised headers, only structurally matching candidates are extracted. Manual selection remains available. Files are processed locally. Maximum 10,000 identifiers, 20 MB workbook. Legacy XLS not supported.

### Comparison selection update
Open Compare identifiers from validation results or Select identifiers on the comparison page. Search or page through the current batch, select 2–4 records, and confirm. Cancel preserves the previous comparison. No checkboxes appear in normal results.

### Dark-first colour refresh
New users start in dark mode. Explicit saved light/dark preferences are respected. Semantic metric colours and chart accents are applied in both themes; print styling is unchanged.

### Visible upload update
The validator now offers a full-width, keyboard-accessible upload button above manual input. Existing Excel/CSV/TXT handlers remain unchanged.

### Correction review update
Added practice batch, current input revalidation, select all and explicit empty/stale states. No legal attribute guessing. See correction-browser-test.py and BROWSER-TESTS.txt.

## Global search update
Search indexes workspace pages, named controls and headings, supported state/company codes, NIC reference data, current validated identifiers and saved collection names. Multi-term matching, ranked results, keyboard navigation, pagination and direct navigation are supported. Search is local, not a live MCA lookup.

### Printable report update
The report preview now opens in the existing native dialog instead of using `window.open`. Preview renders up to 100 records; the summary and both print and standalone HTML download cover the entire selected scope. Use Print / Save as PDF in the dialog or open the downloaded HTML in a browser if the embedded environment blocks printing. Excel and JSON exports remain unchanged. `python report-browser-test.py /path/to/standalone.html` verifies preview with blocked popups, print data/cleanup, filtered reports, and full 105-record export. The browser's native print dialog is not automated.

## Inline correction update
Correction Review now offers an individual Apply fix button and direct bulk application on the same page. Review against source before applying. Undo restores the previous batch, and the log preserves original values. No modal is required for these actions.

### Correction review: current input
The review page now has an editable copy of the shared Validator input. Check current input refreshes the batch and shows valid, invalid and safe-fix counts, including explicit empty and no-fix states. Applying or undoing a correction synchronizes both editors. The service-worker cache version has been bumped.
