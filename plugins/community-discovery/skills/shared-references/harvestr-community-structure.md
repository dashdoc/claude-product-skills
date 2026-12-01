# Harvestr — Community component: discovery map and routing

Used by `itw-process` (where to link an insight), `itw-page-prep` (debrief rows) and any skill that files Community feedback. The general rules (one sub level, few top-level discoveries, plans) are in [harvestr-structure](harvestr-structure.md).

Restructured on 1 Dec 2026: 19 → 13 top-level discoveries. **This map is a snapshot.** Before linking, list the live discoveries (`list_harvestr_discoveries`, `nested_parent_ids: ["4C8ns0vL-"]`). If they differ from this map, trust Harvestr and flag the gap in the report.

Component: 🧩 Community, id `4C8ns0vL-`. Links: `https://app.harvestr.io/components/0/list/<id>`.

## 1. Map

| # | Top-level discovery (id) | Sub-discoveries (id) |
|---|---|---|
| 1 | Find the right carrier for a load, in my network or beyond (`L6np4A78-jj`) | **(A)** Get carriers suggested from my own network and history, not just the ones in my head (`FM7UJ0Pjt61`) · **(B)** Source new carriers when my network has nobody for the lane, region or date (`qM5u51bw_ly`) · Know which of my partners already use Dashdoc (`Z9GQ_d8m6Fj`) · Pick only carriers with the right truck and certificates (`eFgOOifOmOf`) · See what all my partners can take this week (`3XSVsDzAaCl`, hypothesis, no feedback yet) |
| 2 | Trust a carrier before I give it a load: compliant papers and real identity (`fVwOT27qL`) | Check a carrier is who it claims to be, beyond its papers (`KQm1UeBMNF`) · Onboard a new carrier without chasing documents and contracts (`Qswgl3SiNa_`) · Share my own compliance documents once with all my clients (`bOW8qkLWM`) · Gedtrans (`bz2yS2XxZ`) · Control VAT / info on partners (`iPFEssXHj`) · 2 released subs (`f8-4Dvyms`, `Oi-EHnzSw`): don't link new feedback there |
| 3 | Keep control of what I expose to the network: my carriers, my clients, my prices (`PQwVcCCPPHC`) | Guardrail. No subs |
| 4 | Hand an order to a partner without calling to follow up (`lhFNc4lG3p2`) | Get the carrier's answer in the tool, and re-assign fast if it refuses, doesn't answer or doesn't show (`e1ZHlLXyN2y`) · Know the load is done without calling (status, POD) (`SzTx3vmZwCQ`) · Keep both sides informed when the order changes or the site is not ready (`81jcn9SgNoI`) |
| 5 | Offer a load to my carriers in one step instead of one by one (`7BQHO4ypH`) | — |
| 6 | Compare carriers on service quality, not only price (`RXMI8bLu47`) | — |
| 7 | Get paid with confidence when I work with a partner (`--FufzLT_M`) | Get paid on time and recover late invoices (`xgDWy4kDy22`) · Give my client the Gayssot payment attestation without paperwork (`ii3tfPpuMN`) |
| 8 | Fill my trucks' free capacity with loads along their route (`Nafn3cGEqpN`) | Win direct shippers as a carrier (`HrYq0txWdqL`) |
| 9 | Send and receive missions with my load boards without retyping (`sOBvoKPlQhO`) | — |
| 10 | Know the right price on a lane before asking carriers (`BX0G_DvVbmj`) | — |
| 11 | Work with my grouping's members as one group (`lhGGjK_QJ`) | — |
| 12 | Manage my carrier panel: contracts, tenders, compliance (`pgYU2-cPv1a`) | Steer dispatchers to the panel at dispatch time (`9Ebx4HozyWv`) · Run a tender without Excel macros and chasing every carrier (`Tbyvk4Tyl7D`) · Stay under the economic-dependency threshold with each subcontractor (`l2eOcqRasd`) · Answer tenders in one standard format (`DymWrleADJZ`, hypothesis, no feedback yet) |
| 13 | Other topics (to organize) (`qs4t30-vz8`) | Inbox for real leftovers and for items that belong to another team (parked there until the PM dispatches them) |

## 2. Linking rule

**Link to the most specific discovery that fits.** Use a sub-discovery when one matches. Use the parent only when the insight spans several subs, when no sub fits, or for a counter-signal against the whole job. The parent's count already includes its subs, so nothing is lost in the totals.

## 3. Routing traps (the splits people get wrong)

| If the insight is about… | Link to | Not to |
|---|---|---|
| Carriers I already know or have used but don't think of (habit, "the map in my head", rank 2/3, history) | #1 (A) | #1 (B) |
| Nobody in my network for this lane/date; Dashdoc carriers I don't know yet | #1 (B) | #1 (A) |
| **Counter-signal** "I don't want new carriers" | #1 (B), labelled counter-signal. If it also says "I call my own panel/network first", it supports (A): link it to (A) instead | #1 parent |
| Documents missing, expired or late; vigilance obligation; audit export | #2 parent (or Gedtrans if it names GedTrans) | Identity sub |
| Fraud, lookalike email, theft, broker posing as a carrier, "papers prove nothing" | #2 › Check a carrier is who it claims to be | #2 parent |
| Creating a new carrier (accounting, ERP, framework contract) | #2 › Onboard | #2 parent |
| Carrier side: share my own documents once | #2 › Share my own compliance documents | #2 parent |
| Keep my list private, hide my client, load without a price, introductions only with consent | #3 | #1 or #5 |
| Refusal, no answer, no-show, pending acceptance, re-assigning | #4 › Get the answer | #4 parent |
| Loaded/delivered status, POD, chasing by phone to know it's done | #4 › Know the load is done | #4 parent |
| Cancellations, schedule changes, site not ready, plate/driver in advance | #4 › Keep both sides informed | #4 parent |
| "The phone stays" type counter-signals on handing an order | #4 parent | a sub |
| Reliability, rating, CSR, no-show history, "do not use" list | #6 | #2 |
| Will a new partner pay me (before the load), prepay a new client | #7 parent | Paid on time |
| Late invoices, collection, cash flow, paper originals delaying payment | #7 › Paid on time | #7 parent |
| Carrier wants its own shippers / direct industrial clients | #8 › Win direct shippers | #8 parent |
| Market price of a lane | #10 | #12 |
| **My own** price grid or ranking shown when I dispatch, warning above the grid | #12 › Steer dispatchers | #10 |
| After-the-fact check that the panel/grid was respected, panel analytics | #12 parent | Steer sub |
| Grouping revenue/reporting exports (e.g. revenue per grouping member) | #13, flagged "other team" | #11 |
| Invoicing, transport ops UX, driver app, address book | #13, flagged "other team" (Financials, Transport mgmt, Admin & Onboarding) | a Community discovery |

## 4. Creating discoveries

Don't create new discoveries from an interview. Needs that fit nothing go to #13 "Other topics (to organize)". Name candidates for their own discovery in the report.
