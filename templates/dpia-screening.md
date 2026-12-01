---
id: dpia-screening
kind: template
group: "Using AI safely"
title: "DPIA screening for AI uses"
version: "0.1.2"
licence: "MIT"
source: "MilUX's own practice. Drawn up for its AI enablement work with small and mid-sized firms and rewritten for a firm to use on its own."
sources:
  - "ICO guidance on AI and data protection: accountability and governance"
  - "ICO guidance on data protection impact assessments"
  - "Data (Use and Access) Act 2025"
  - "UK GDPR Articles 22A to 22D and Article 35"
reviewed: 2026-12-01
review_by: 2027-12-01
time_sensitive: true
---

# DPIA screening for AI uses


*A starting template, as at 1 December 2026. Adapt it to your organisation before you rely on it. It is not legal advice. Check the law, the guidance and each supplier's terms against the current versions before use.*

Use this to decide whether a new AI use needs a full data protection impact assessment (DPIA), to record that decision, and, where one is needed, to write a short DPIA shaped for AI.

**When to use it.** At intake for every new AI use that might touch personal data, before any tool is bought or switched on. Run it again when the use changes: new data, new tool, new connector, an agent given new permissions, or a move from drafting to deciding.

**Who completes it.** The person proposing the use, with the firm's data protection lead (or the AI owner in a small firm). About 20 minutes for the screening; one to three hours for the short DPIA.

**Read this first.**
- The regulator's starting point is that AI use will, in "the vast majority of cases", involve processing likely to result in high risk. So the default answer for AI touching personal data is **do a DPIA**. Screening exists to record the cases where it is genuinely not needed, and why.
- Since 30 September 2026 the regulator is the Information Commission; its guidance is still at ico.org.uk. The ICO's AI guidance and its DPIA guidance are both under review following the Data (Use and Access) Act 2025. Check the current guidance on the day.
- This is not legal advice. If Part C sends you to a solicitor or data protection officer, stop there.

---

## Before you start: classified, contract-marked and export controlled material

This screening is about personal data. It does not decide whether other restricted material may go into an AI tool. If the use would involve any of these, stop and get a written position first:

- **Classified or contract-marked material** (anything marked OFFICIAL-SENSITIVE, anything at SECRET or above, or anything your contract restricts): ask your customer's security authority.
- **Export controlled technology or technical data:** ask whoever holds export control in your firm, and take advice if nobody does.

Come back to this screening only for the personal data in a use that has cleared both.

---

## Part A: describe the use

| Field | Answer |
|---|---|
| Use name | [Short name, for example "AI-drafted replies to customer complaints"] |
| Register reference | [AI register ID] |
| Proposed by | [Role] |
| Business owner | [Role accountable for the use] |
| Date | [DD Month YYYY] |
| What the AI will do | [One or two sentences: drafts, summarises, searches, classifies, decides, acts] |
| Who the data is about | [Customers, staff, applicants, patients, members of the public, children] |
| What data goes in | [List fields or document types, for example names, emails, case notes] |
| Where the data comes from | [System, mailbox, upload, connector] |
| Tool and plan | [Product and plan] |
| Account type | [Business account under the firm's admin / Personal or consumer account] |
| Training on our data | [Off by contract or default / On / Not known] |
| Where processed | [UK / EU / US / Not known] |
| Retention in the tool | [Period and setting used] |
| Connectors or agents involved | [Name each and its access scope] |
| What happens to the output | [Read by staff only / Sent to the person / Used in a decision about the person / Published] |
| Human check | [Who reviews the output before it is used, and what they check] |

If the account type is personal or consumer, stop. A personal account is no place for personal data the firm is responsible for.

---

## Part B: screening questions

Answer each question Yes, No or Unsure. "Unsure" counts as Yes until resolved.

### B1. Is personal data involved at all?

| # | Question | Y / N / U | Notes |
|---|---|---|---|
| 1 | Will any information about an identifiable living person go into the tool, be retrieved by it, or come out of it? Include names in documents, email signatures, meeting transcripts and inferences | | |

If the answer to 1 is a confident **No**, go to Part C and record "No personal data".

### B2. High-risk indicators

| # | Question | Y / N / U | Notes |
|---|---|---|---|
| 2 | Does the use involve special category data (health, ethnicity, religion, sexual orientation, biometrics, genetics, trade union membership, political opinions) or criminal offence data? | | |
| 3 | Is the data about children or people in a vulnerable position (patients, care users, people in debt, job applicants)? | | |
| 4 | Will the output be used in a decision with a legal or similarly significant effect on a person (hiring, pay, performance, credit, pricing for an individual, access to a service)? | | |
| 5 | Could that decision be made without meaningful human involvement, meaning a person who genuinely weighs the output rather than approving it by default? | | |
| 6 | Does it profile or score people, or predict their behaviour, performance or preferences? | | |
| 7 | Does it monitor staff (productivity, sentiment, communications, attendance)? | | |
| 8 | Is it large scale: many people, many records, or a whole customer or staff base? | | |
| 9 | Does it combine or match data from different sources in ways people would not expect? | | |
| 10 | Would the people concerned be unaware their data is processed this way (invisible processing), for example an agent reading mailboxes or a meeting transcribed without notice? | | |
| 11 | Is the data, or any part of the processing, outside the UK? | | |
| 12 | Does the vendor use the data for its own purposes, such as training, which may make it a controller for that phase? | | |
| 13 | Will an agent or connector have access to more data than this task needs (whole mailboxes, whole drives, "in case it is useful")? | | |
| 14 | Can the AI take actions affecting people (send, share, delete, publish) without a person approving each one? | | |
| 15 | Will outputs about people be relied on outside the firm (sent to a client, regulator, court or the person themselves)? | | |
| 16 | Would it be hard to find, correct or delete a person's data if they asked (memory, logs, vector stores, feedback buttons)? | | |
| 17 | Is this a new kind of processing for the firm, or a new tool the firm has not assessed before? | | |
| 18 | Does it track people's location or behaviour, systematically monitor a publicly accessible area on a large scale, use special category data in deciding whether someone gets a product, service or benefit, or could a breach put someone's physical health or safety at risk? | | |

### B3. Low-risk conditions (all must be true to screen out)

| # | Condition | True / False |
|---|---|---|
| L1 | Personal data is incidental to the task (for example a name in a document being reformatted), not its subject | |
| L2 | The tool is an approved business-tier service with a DPA, training off and retention set | |
| L3 | Data is minimised: only what the task needs, pseudonymised where practical | |
| L4 | No output is used to make or inform a decision about a person | |
| L5 | A named person reviews every output before it leaves the firm | |
| L6 | The use is covered by the firm's privacy notice | |

---

## Part C: decision rule

| Result | Decision |
|---|---|
| Q1 is No | **No DPIA needed.** Record the reason. Re-screen if the use changes |
| Q1 is Yes, every Q2 to Q18 is No, and L1 to L6 are all true | **No full DPIA needed.** Record the reason in Part D. This should be the minority of AI uses |
| Any one of Q2 to Q18 is Yes or Unsure | **Full DPIA required** before processing starts. This is stricter than the legal minimum, which turns on whether the processing is likely to result in a high risk; the firm chooses the stricter line for AI. Use the outline in Part E |
| Q4 and Q5 are both Yes, and either the decision rests wholly or partly on special category data or the lawful basis is recognised legitimate interests | **Full DPIA and refer to your solicitor or data protection officer** before going further. Article 22B UK GDPR restricts these decisions |
| Q4 is Yes and Q5 is Yes | **Full DPIA.** Build in the four safeguards: tell the person, let them make representations, give human intervention, let them contest |
| Q11 is Yes and the transfer basis is not clear | **Full DPIA**, and confirm the transfer basis (for US providers, check the Data Privacy Framework List). Refer if unclear |
| A full DPIA leaves high residual risk | **Do not start.** The controller must consult the regulator before processing. Refer to the solicitor or data protection officer |

---

## Part D: record of the screening decision

| Field | Entry |
|---|---|
| Use name and register reference | [ ] |
| Screening completed by | [Role] |
| Date | [DD Month YYYY] |
| Questions answered Yes or Unsure | [List numbers] |
| Decision | [No personal data / No full DPIA needed / Full DPIA required / Full DPIA and referral] |
| Reason (required if no DPIA) | [Plain words: why the risk is not high. Cite L1 to L6] |
| Conditions attached | [For example "names only, no case notes"; "pseudonymise before upload"; "Manual approval mode"] |
| Referral made to | [Solicitor or data protection officer, date, or "none needed"] |
| Approved by | [Business owner, role] |
| Re-screen trigger or date | [Date, or the change that would trigger it] |

File this with the AI register entry. Keep it even when the answer is "no DPIA": the regulator expects the reasoning to be recorded.

---

## Part E: short DPIA outline for AI uses

Use your own DPIA template if you have one, and make sure it covers these points. Keep it as a living document: review it when the tool, data, vendor terms or use change, and at least once a year.

### E1. The processing

- **Purpose.** What the AI is for, in one paragraph. Avoid purposes so broad they cover anything.
- **Data.** Categories of person and data; volumes; sources.
- **Data flow.** Draw it: source system, connector, AI service, model provider and any subprocessors, where output is stored, who sees it. Include logs, memory and feedback.
- **Vendor and location.** Vendor, plan, processing location, subprocessors, retention setting, training setting, ZDR if any. Attach the answers to the supplier due diligence questions.
- **Roles.** Controller and processor for each phase (input, model processing, training if any, output). Roles follow who decides, not the contract label.

### E2. Necessity and proportionality

- **Lawful basis** for each purpose, and an Article 9 condition for special category data. Ordinary legitimate interests needs a documented legitimate interests assessment.
- **Minimisation.** Why each data item is needed; what was removed; pseudonymisation used (keys held separately, encrypted, access-logged).
- **Less intrusive alternatives** considered, and why they were not chosen.
- **Transparency.** How people are told: privacy notice wording, point-of-use notice, staff briefing.
- **Rights.** How access, correction, erasure and objection requests will be met, including data held in logs, memory and the vendor's systems.
- **Transfers.** Basis for any transfer outside the UK.
- **Retention.** Period in the tool, in logs and in output stores.

### E3. Risks to individuals

Score each risk for likelihood (Remote, Possible, Probable) and severity (Minimal, Significant, Severe).

| # | Risk | Typical AI cause | Likelihood | Severity | Overall |
|---|---|---|---|---|---|
| R1 | Inaccurate information about a person is used or sent | Hallucination; out-of-date source | | | |
| R2 | Unfair or discriminatory outcome | Bias in model or data; proxy variables | | | |
| R3 | Data disclosed to people who should not see it | Oversharing through enterprise search; wrong recipient by agent | | | |
| R4 | Data exfiltrated by injected instructions | Indirect prompt injection via email, web or documents | | | |
| R5 | Data retained or reused beyond purpose | Vendor training; feedback buttons; long default retention | | | |
| R6 | Decision made without meaningful human involvement | Rubber-stamp review; automation bias | | | |
| R7 | People unaware of processing | Agents and connectors working in the background | | | |
| R8 | Rights cannot be honoured | Memory, logs and vector stores not searchable | | | |
| R9 | Transfer without adequate protection | Processing outside the UK | | | |
| R10 | [Use-specific risk] | | | | |

### E4. Measures

| Risk | Measure | Owner | Done by | Residual risk |
|---|---|---|---|---|
| [R1] | [For example: named reviewer checks every fact and figure against the source before sending] | [Role] | [Date] | [Low / Medium / High] |
| [R3] | [For example: permissions review and sensitive sites excluded before launch] | | | |
| [R4] | [For example: connector set to Needs approval; least privilege; logging of tool calls] | | | |
| [R6] | [For example: Article 22C safeguards built into the process] | | | |

### E5. Consultation and sign-off

| Item | Entry |
|---|---|
| Staff or representatives consulted | [Who, when, what they said] |
| Data protection officer or lead advice | [Summary, date] |
| Residual risk accepted by | [Role, date] |
| Residual high risk? | [No / Yes: consult the regulator before processing] |
| Next review | [Date] |

---

## Notes for whoever runs it

- Run the screening live with the person proposing the use. Ten minutes on Part A usually shows the answer before you reach Part B.
- People under-report personal data. Ask to see three real inputs. Names in signatures, meeting attendees and free-text notes all count.
- If the answer to "who checks the output" is "the person sending it, quickly", treat Q5 as Unsure.
- Staff monitoring, AI-scored performance and productivity analytics always get a full DPIA.
