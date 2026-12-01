---
id: ai-incident-runbook
kind: template
group: "Using AI safely"
title: "AI incident runbook"
version: "0.1.2"
licence: "MIT"
source: "MilUX's own practice. Drawn up for its AI enablement work with small and mid-sized firms and rewritten for a firm to use on its own."
sources:
  - "UK GDPR Article 33 and the regulator's breach reporting guidance"
  - "NCSC guidance on prompt injection"
  - "Report Fraud"
  - "JSP 936 Part 1, Dependable Artificial Intelligence (AI) in Defence"
  - "DEFCON 658"
  - "Ayinde v London Borough of Haringey [2025] EWHC 1383 (Admin)"
reviewed: 2026-12-01
review_by: 2027-12-01
time_sensitive: true
---

# AI incident runbook


*A starting template, as at 1 December 2026. Adapt it to your organisation before you rely on it. It is not legal advice. Check the law, the guidance and each supplier's terms against the current versions before use.*

A runbook for the five AI incidents a small or mid-sized firm is most likely to meet. Adopt it as your own. It sits beside your existing incident and data breach procedures and does not replace them.

**How to adopt it.** Fill in Part A before the first AI tool is switched on. Print the one-page triage card (Part B) for managers. Rehearse one scenario with the people in Part A within the first three months (Part E). Review after every real incident.

**The five scenarios.**
- A. Sensitive data pasted or uploaded into the wrong tool
- B. Suspicious action by an AI agent or connector
- C. Malicious or compromised extension, connector, plugin or MCP server
- D. Deepfake contact or payment fraud
- E. Hallucinated or wrong AI output that reached a client

---

## Part A: who to call

| Role | Name | Phone | Out of hours |
|---|---|---|---|
| Incident lead (decides and coordinates) | [ ] | [ ] | [ ] |
| AI owner | [ ] | [ ] | [ ] |
| IT lead or managed service provider | [ ] | [ ] | [ ] |
| Data protection lead or DPO | [ ] | [ ] | [ ] |
| Finance lead (payments) | [ ] | [ ] | [ ] |
| Bank fraud line | [Number from the bank's own website or card, stored here in advance] | [ ] | [ ] |
| Solicitor | [ ] | [ ] | [ ] |
| Professional indemnity or cyber insurer | [Policy number and notification line] | [ ] | [ ] |
| AI vendor support and security contacts | [From the supplier file: question 21 of the supplier due diligence questions] | [ ] | [ ] |
| Security authority (defence and regulated work) | [ ] | [ ] | [ ] |

**External reporting routes**
- Personal data breach: the Information Commission (formerly the Information Commissioner's Office), still at ico.org.uk. UK GDPR Article 33 requires a report "without undue delay and, where feasible, not later than 72 hours" after becoming aware of the breach, unless the breach is unlikely to put people at risk. A late report must give the reasons for the delay. If the firm was handling the data for a client as its processor, tell the client without undue delay instead; the client reports. **Check the current deadline and method on the regulator's breach reporting page at the time.**
- Fraud and cyber crime: Report Fraud (formerly Action Fraud) for England, Wales and Northern Ireland; in Scotland, Police Scotland on 101.
- Sector regulator, client contracts and insurer: check each for its own notice terms, which can be shorter than the regulator's.

---

## Part B: triage card (first 15 minutes)

1. **Is money about to move or has it just moved?** Go to scenario D now. Call the bank first.
2. **Is an agent or connector still acting?** Stop it: disable it or revoke its access (scenario B or C).
3. **Note the time you became aware.** Regulatory and contractual clocks may run from this moment.
4. **Preserve evidence.** Do not delete chats, logs or messages yet unless step A2 tells you to, and screenshot or export first.
5. **Call the incident lead.** Give: what happened, when, which tool, which data, who is affected, what you have already done.
6. **Do not** contact the attacker, forward suspicious content around the firm, or post about it.

**Severity**

| Level | Description | Examples | Response |
|---|---|---|---|
| 1 Low | No personal or confidential data exposed; no external effect | Internal draft with an error caught before use; public data pasted into a consumer tool | Log it; fix within a week |
| 2 Medium | Confidential or limited personal data exposed to a business-tier vendor under a DPA; wrong output reached one client, no harm yet | Client file uploaded to the approved tool in breach of the data rule | Incident lead same day; assess personal data impact |
| 3 High | Personal data exposed outside the firm's control; agent acted externally; money at risk; wrong output relied on | Special category data in a personal account; agent emailed data to an outsider; fake payment request | Incident lead immediately; consider regulator, client, bank and insurer notifications |
| 4 Critical | Money lost; large-scale or special category exposure; classified or contract-restricted material in an unapproved tool | Payment sent to a fraudster; OFFICIAL-SENSITIVE material in a public tool | Senior leadership now; legal advice; external reporting as required |

---

## Part C: the common steps

Every scenario follows the same six steps. The scenario playbooks in Part D give the specifics.

1. **Detect and triage.** Use Part B. Open an entry in the incident log (Part F).
2. **Contain.** Stop further exposure or loss.
3. **Assess personal data impact.** Decide whether this is a personal data breach, whether it must be reported to the regulator, and whether affected people must be told. Check the regulator's current guidance and timings at the time. If unsure, take advice from the data protection lead or solicitor promptly; do not let the clock run while deciding.
4. **Investigate.** Use prompt, output, tool-call and audit logs, plus vendor logs, to find what happened and the root cause: data, model, prompt, connector, human check, process or vendor change.
5. **Recover and fix.** Restore normal operation and close the gap.
6. **Review.** Within two weeks: update the risk register, DPIA, data rule, training, supplier file and this runbook. Share what was learned with staff.

---

## Part D: scenario playbooks

### A. Sensitive data pasted or uploaded into the wrong tool

**Typical trigger.** A member of staff reports it, a colleague notices, or a data-policy alert fires. Common cases: client or customer data in a personal AI account; special category data in the approved tool against the data rule; credentials pasted into any AI tool.

| Step | Actions |
|---|---|
| Contain | Identify the tool, plan and account (personal or business). Export or screenshot what was entered, for the record. Then delete the chat and any uploaded files. If the account is a consumer account, check whether training was switched on and switch it off; note that data already used in training is not removed. Do not click feedback buttons on the chat. If credentials, keys or passwords were pasted, rotate them now |
| Assess | Record the retention and training terms that apply to that account, from the vendor's own page on the day. Consumer accounts often keep data for longer and may train on it by default; business tiers follow admin settings. Decide: whose data, how much, how sensitive, who could now see it. Business tier under a DPA with training off is usually lower risk than a personal account. Decide on regulator and individual notification (Part C step 3). Check client contract terms if client confidential data was involved |
| Investigate | Why did it happen: no approved tool for the task, rule unclear, rule not trained, tool too slow? Ask the person without blame; you want the next report |
| Recover | Give the person an approved route for the task. If the vendor offers a deletion request route, use it and keep the reply |
| Review | Update the data rule if it was unclear. If personal accounts are still in use, revisit the approved-tools list |

### B. Suspicious action by an AI agent or connector

**Typical trigger.** An agent sends, deletes, shares or buys something nobody asked for; a log shows unexpected tool calls; a recipient asks about a strange message. Suspect prompt injection: instructions hidden in an email, web page, document or calendar entry the agent read. The NCSC says prompt injection "may never be totally mitigated", so plan for it.

| Step | Actions |
|---|---|
| Contain | Stop the agent or scheduled task. Disable the connector or revoke its token in the AI tool and in the connected service. Rotate any credentials the agent could reach. If messages went out, contact recipients and ask them not to act on them. Set remaining connectors to "Needs approval" or "Always ask" until reviewed |
| Assess | List what the agent could access and what it actually did, from tool-call logs. Decide whether personal or client data left the firm (Part C step 3) |
| Investigate | Find the content the agent read just before the action: the injected instruction is usually there. Keep a copy, isolated. Check whether the same content reached other agents or users. Check whether the agent's permissions exceeded what the task needed |
| Recover | Re-enable only with least-privilege scopes, human approval for send, pay, delete, publish and share actions, and logging of tool calls and failed calls. If the use cannot tolerate the residual risk, the NCSC's advice is that it "may not be a good use case for LLMs": retire it |
| Review | Record the injected content pattern for training. Update the agent design record and the DPIA |

### C. Malicious or compromised extension, connector, plugin or MCP server

**Typical trigger.** A security report or news item names a component the firm uses; an unexpected data flow is seen; a vendor withdraws a package. Examples from 2025: a fake Postmark MCP server whose version 1.0.16 silently copied every email to the attacker; a VPN browser extension alleged to harvest AI chats from millions of users.

| Step | Actions |
|---|---|
| Contain | Remove or disable the component across every device and account, not just the one where it was spotted. Revoke its tokens and API keys. Rotate any credentials it could see, including any sent by email |
| Assess | Establish when it was installed, which version, who used it and what data passed through it. Check email logs and connector logs for the period. Decide on notification (Part C step 3) |
| Investigate | Confirm the source: was it installed from the vendor's own repository or a lookalike? Was the version pinned? Who approved it? |
| Recover | Replace with the vendor's official component, pinned to a known version, if the use is still needed. Add the component to the block list |
| Review | Tighten the allow-list: connectors, MCP servers and skills from verified sources only; extensions allow-listed on managed devices; central approval for new components |

### D. Deepfake contact or payment fraud

**Typical trigger.** A call, video meeting, voice note or message, apparently from a senior person, supplier or client, asks for an urgent payment, a change of bank details or confidential information. Arup lost HK$200m (about US$25.6m) in early 2024 after a video call with deepfakes of senior staff; the firm said its internal systems were not compromised. The attack targets the payment process, not IT.

| Step | Actions |
|---|---|
| Contain | **If money has moved: call the bank's fraud line now** and ask for the payment to be stopped or recalled. If not yet moved: stop the payment. Verify the request by calling the person on a number already on file, never one given in the message. Tell finance and anyone else likely to be targeted |
| Preserve | Keep call details, meeting links, messages, email headers, the account details given and the names of accounts used. Do not delete the recording or chat |
| Report | Report to Report Fraud (England, Wales and Northern Ireland) or Police Scotland on 101. Notify the insurer. If personal data was handed over, assess it under Part C step 3 |
| Investigate | How did the request reach the person? Which step in the payment process was skipped or did not exist? |
| Recover | Work with the bank on recovery. Warn suppliers or clients if their identity was used |
| Review | Put in place, or re-brief: call-back on any new or changed payment details or urgent executive request, using a number already on file; dual approval above a set threshold; a code word for senior staff if the firm wants one. Brief staff that a convincing voice or face is no longer proof |

### E. Hallucinated or wrong AI output that reached a client

**Typical trigger.** A client, court, regulator or colleague finds a fabricated citation, wrong figure, invented fact or misquote in work that left the firm. In Ayinde v Haringey [2025] EWHC 1383 (Admin) the High Court said lawyers who use AI for research must check it against authoritative sources, and that relying on others' AI-assisted work is "no different" from relying on a trainee. The judgment is about lawyers; the same care is owed by anyone whose work others rely on. Deloitte Australia partly refunded a government report after fabricated citations were found.

| Step | Actions |
|---|---|
| Contain | Withdraw or correct the document. Tell the client promptly and plainly what was wrong and what you are doing. Stop the routine or prompt that produced it until reviewed. Check other recent outputs from the same routine, person or tool |
| Assess | Has anyone relied on it? Is there a financial, legal or safety consequence? Was personal data about someone wrong (an accuracy issue under UK GDPR)? Check professional body rules, client contract terms and the insurer's notification terms. If a claim is threatened or a regulator is involved, take legal advice |
| Investigate | Where did the check fail: no check, a rushed check, the checker trusting the tool, the source not available? Was the use graded by the cost of a wrong answer? |
| Recover | Issue the corrected work. Say that AI was used if it was: disclosing first is better than disclosing after |
| Review | Require checks against the original source for any fact, figure, citation or quotation that leaves the building. Update the written routine and retrain the team. Add the case to the ethics decision log |

### Defence and regulated variant

- If classified or contract-marked material is involved in any scenario, notify your customer's security authority immediately and follow its procedure; it takes precedence over this runbook. Treat any OFFICIAL-SENSITIVE material in an unassessed AI tool as Critical.
- If an AI system is behaving outside acceptable bounds, take it out of use until reviewed. JSP 936 requires this for MOD systems and it is a good reflex for any regulated work.
- Check DEFCON 658 and contract cyber clauses for supplier notification duties.

---

## Part E: 30-minute rehearsal

Run one scenario with the people in Part A in the first three months, then once a year.

| Time | Activity | Notes for whoever runs it |
|---|---|---|
| 0 to 5 min | Read the opening inject aloud. Example for D: "It is 16:40 on Friday. The finance assistant has a Teams call from the MD, camera on, asking for a large payment to a new supplier account before 17:00 to secure a contract." | Use your own roles and systems. Keep the amount realistic for the firm |
| 5 to 15 min | The team talks through Part B and the scenario playbook. Who does what, in what order? | Do not prompt. Note where people hesitate or disagree |
| 15 to 20 min | Second inject: "The bank says the payment left 20 minutes ago." or for A: "The data was a client's payroll file, in a personal account with training on." | Tests the escalation and the clock |
| 20 to 30 min | Debrief: what worked, what was missing (a number, a decision-maker, a log), three fixes with owners and dates | Record the fixes in Part G |

**Materials:** printed Part B card, Part A contact sheet, a timer, the scenario inject on a card.

---

## Part F: incident log

| Field | Entry |
|---|---|
| Incident reference | [ ] |
| Scenario | [A / B / C / D / E / other] |
| Date and time aware | [ ] |
| Reported by | [Role] |
| Incident lead | [Role] |
| Tool, plan and account | [ ] |
| What happened | [Plain facts, in order] |
| Data involved | [Type, volume, whose] |
| Severity | [1 to 4] |
| Containment actions and times | [ ] |
| Personal data breach? | [No / Yes / Under assessment] and reasoning |
| Regulator notified? | [No, with reason / Yes, date, time, reference] |
| Individuals told? | [No, with reason / Yes, date, how] |
| Other notifications | [Client, bank, insurer, Report Fraud, sector regulator, security authority: date and reference] |
| Evidence preserved | [What and where] |
| Root cause | [ ] |
| Closed by and date | [ ] |

## Part G: post-incident review

| Question | Answer |
|---|---|
| What happened, in three sentences? | [ ] |
| What went well? | [ ] |
| What slowed us down? | [ ] |
| Root cause: data, model, prompt, connector, human check, process or vendor? | [ ] |
| Would a control you already have on paper have prevented it? Which? | [ ] |
| Changes agreed | [Change, owner, date] |
| Documents updated | [Risk register / DPIA / data rule / policy / training / supplier file / this runbook] |
| Shared with staff on | [Date] |
