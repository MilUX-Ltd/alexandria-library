---
id: ethics-check
kind: template
group: "Using AI safely"
title: "Ethics check for a proposed AI use"
version: "0.1.0"
licence: "MIT AND OGL-UK-3.0"
source: "MilUX's own practice. Drawn up for its AI enablement work with small and mid-sized firms and rewritten for a firm to use on its own."
sources:
  - "A pro-innovation approach to AI regulation (UK government white paper): the five principles"
  - "Data and AI Ethics Framework and self-assessment tool (UK government)"
  - "Algorithmic Transparency Recording Standard (UK government)"
  - "JSP 936 Part 1, Dependable Artificial Intelligence (AI) in Defence"
  - "UK GDPR Articles 22A to 22D"
reviewed: 2026-11-28
review_by: 2027-05-28
time_sensitive: true
---

# Ethics check for a proposed AI use


*Draft, as at 25 October 2026. Not yet used in a live engagement. This is a starting document and not legal advice. Check the law, the guidance and each supplier's terms against the current versions before use.*

Three tools in one template: the **15-question ethics check** for every proposed AI use, the **decision log** that records what was decided, and the **public "how we use AI" statement**. The completed forms are yours.

## How to use this template

| | |
|---|---|
| **When** | Every proposed AI use, before it goes ahead. Again when the use, the tool, the model or the data changes |
| **Who** | The person who will own the use. The firm's accountable owner for AI signs Part D |
| **Time** | 10 to 20 minutes for the check; 5 minutes per decision log entry; about 1 hour for the first public statement |
| **With** | If personal data is involved, the DPIA screening. If the use raises a legal question, a qualified lawyer |

**Notes for whoever runs it.**
- Run it out loud, not as a form handed over. The ambers are where the useful conversation happens.
- Rate what is true today, not what is planned. A planned control counts once it is in place.
- If two people rate a question differently, rate it amber and write down why.
- Do not soften a red to get a use through. A red is a design problem to solve, not a verdict on the person.

---

## Part A: The use

| Field | Entry |
|---|---|
| Use case name | [Short name, for example "Draft first replies to customer emails"] |
| Use-case owner | [Name and role] |
| Date of check | [DD Month YYYY] |
| Tool, vendor and plan | [Tool name, vendor, business or enterprise plan] |
| Model and version | [Model name and version, if known] |
| What the AI does | [One sentence: drafts, summarises, classifies, decides, searches] |
| What a person does with the output | [Reviews and sends / uses as input to a decision / no human step] |
| Who sees the output | [Internal staff only / customers / third parties / the public] |
| People affected | [Customers, staff, candidates, patients, the public] |
| Data that goes in | [Types of data, and whether any is personal, special category, client-confidential, privileged or classified] |
| Where the data goes | [Vendor, processing location, retention setting] |
| Defence or MOD supply chain? | [Yes / No. If yes, complete Part C] |

---

## Part B: The 15-question check

Rate each question **G** (green), **A** (amber) or **R** (red). The five principles are the UK government's. The questions, the red flags and the "green looks like" column are MilUX's own practice guidance.

### Principle 1: Safe and secure

| # | Question | Green looks like | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|---|
| 1 | Who could be harmed, and how badly, if it is wrong? | Low-stakes internal work; a wrong answer is caught and costs minutes | Decisions on jobs, money, health, liberty, children or vulnerable adults | [ ] | [ ] |
| 2 | Is the output checked against sources? | A named person checks every fact, figure, citation and quotation against the original before it leaves the firm | Facts, citations or figures leaving the firm unchecked | [ ] | [ ] |
| 3 | Could it persuade or exploit? | Neutral tone; not tuned for engagement; vulnerable users routed to a person | Engagement-tuned; used with vulnerable people without a human route | [ ] | [ ] |
| 4 | Are we locked in? | Prompts and data exportable; exit route written down | No exit plan; data not exportable | [ ] | [ ] |

### Principle 2: Appropriate transparency and explainability

| # | Question | Green looks like | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|---|
| 5 | Will people know AI is involved? | Customers told when they deal with a bot; AI-drafted, human-checked work described as such where it matters | A bot posing as a human; AI text presented as personally written | [ ] | [ ] |
| 6 | Is it research data? | Not research data, or synthetic output labelled and used only to draft questions | Synthetic respondents reported as real people | [ ] | [ ] |

### Principle 3: Fairness

| # | Question | Green looks like | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|---|
| 7 | What is the job, and who benefits? | Clear benefit to customers or staff, as well as the firm | No clear benefit to customers or staff; benefit to the firm only, with costs falling on others | [ ] | [ ] |
| 8 | Could outcomes differ by sex, ethnicity, age, disability or postcode? | Not a decision about people, or outcomes tested by group before launch and on a schedule | No plan to test outcomes by group; proxy variables (postcode, name, education) in use | [ ] | [ ] |
| 9 | What personal data goes in, and where does it go? | No personal data, or an approved business tool with a DPIA done and data rules followed | Staff or customer data in a public tool; no DPIA; biometrics | [ ] | [ ] |
| 10 | Whose work or rights are used? | Own material or licensed material; vendor IP indemnity in place | Imitating a living creator; unclear vendor indemnity | [ ] | [ ] |
| 11 | Does it change anyone's job or skills? | Staff told and consulted; skills the firm must keep are still practised | Staff not told; core skills no longer practised | [ ] | [ ] |

### Principle 4: Accountability and governance

| # | Question | Green looks like | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|---|
| 12 | Can the human reviewer realistically overrule it? | Reviewer has the time, the authority and the training to change the outcome | No time, no authority, or no training to spot errors | [ ] | [ ] |
| 13 | Is this the smallest tool that works? | The lightest tool and model that does the job | Heavy generation (video, images, large models) for trivial gain | [ ] | [ ] |

### Principle 5: Contestability and redress

| # | Question | Green looks like | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|---|
| 14 | Does it decide, or does a person decide? | A person decides; or, for a solely automated significant decision, the four safeguards (inform, representations, human intervention, contest) are built in | Solely automated significant decisions without safeguards or a route to challenge | [ ] | [ ] |
| 15 | What happens when it is wrong? | Named owner; correction and complaints route; model version recorded | No owner, no correction route, no record of the model version | [ ] | [ ] |

---

## Part C: Defence add-on (MOD and MOD supply chain only)

| # | Question | Red flags | G/A/R | Notes and evidence |
|---|---|---|---|---|
| D1 | Which RAISO owns this, and who in the supplier answers to them? | No named MOD owner; no supplier point of contact | [ ] | [ ] |
| D2 | What is the JSP 936 ethical risk rating, before and after controls? | Not rated; critical risk without referral | [ ] | [ ] |
| D3 | Is data provenance documented? | Training or reference data of unknown origin | [ ] | [ ] |

Before any defence use: confirm the classification of the material and that the customer's security function has assured the tool in writing for that classification. If not, the use stops here.

---

## Part D: Score and outcome

| Count | Number |
|---|---|
| Greens | [ ] |
| Ambers | [ ] |
| Reds | [ ] |

**Outcome rules.**

| Result | Outcome | What happens next |
|---|---|---|
| **Any red** | **Stop and escalate** | The use does not go ahead as designed. Tell the firm's accountable owner for AI the same day. Redesign and re-run the check |
| **Two or more ambers** | **Proceed with conditions** | Enter it in the decision log (Part E) with a named owner, the conditions and a review date |
| **All green, or one amber** | **Proceed** | File this check with the record of the use. Note the amber and how it is handled |
| **Personal data involved** (any outcome) | Also run DPIA screening | The DPIA screening template |
| **Any legal referral trigger** (any outcome) | Also refer | Use the fixed line: "This is a legal question with consequences; please take advice from a qualified lawyer before acting." |
| **Customer-facing or high stakes** (any outcome) | Also red-team before launch | Have people who did not build it try to make it fail before a customer does |

| Decision | Entry |
|---|---|
| Outcome | [Proceed / Proceed with conditions / Stop and escalate] |
| Conditions | [What must be true before and during use] |
| Review date | [DD Month YYYY] |
| Use-case owner | [Name, role, date] |
| Accountable owner for AI | [Name, role, date] |

---

## Part E: Decision log

Keep one log for the firm, in a shared sheet. One row per decision. Approve at **residual** risk, after controls, not inherent risk (the JSP 936 rule, worth copying everywhere).

| Field | What to write |
|---|---|
| Date | [DD Month YYYY] |
| Use case and owner | [Name of use; owner's name and role] |
| Model, vendor and version | [For example: model name and version, vendor, plan] |
| People affected | [Who] |
| Check result | [Each red and amber, with its reason] |
| Options considered | [Including "do not use AI here"] |
| Decision and conditions | [What was decided; conditions attached] |
| Who was consulted | [Staff, representatives, customers] |
| Residual risk | [Low / Medium / High, after controls, with one line of reasoning] |
| Review date | [DD Month YYYY] |
| Link to DPIA | [Link, or "not required: reason"] |

**Log sheet** (copy into a spreadsheet):

| Date | Use case and owner | Model, vendor, version | People affected | Check result | Options considered | Decision and conditions | Consulted | Residual risk | Review date | DPIA link |
|---|---|---|---|---|---|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

Add a row whenever: two or more ambers are recorded; a red is resolved; the model, vendor or data changes; an incident occurs; a review date is reached.

---

## Part F: Public "how we use AI" statement

**Rules for writing it.**
- 150 to 250 words.
- Lead with what the customer gets and the safeguards, not the technology. In a US experiment, the word "AI" on its own lowered purchase intention, especially for high-risk products.
- Use the headings below (modelled on the government's Algorithmic Transparency Recording Standard).
- Every claim must be true today. If a safeguard is planned, leave it out until it exists.
- Publish it on the website and link it from the privacy notice. Review it whenever a use changes, and at least every six months.

**Template.**

> **How we use AI at [Firm name]**
>
> **Where we use it.** We use AI tools to help our team [task 1, for example "draft first replies to enquiries"], [task 2] and [task 3], so that [benefit to the customer, for example "you hear back faster"].
>
> **Where we do not.** We never use AI alone to decide [for example "on hiring, prices for individual customers, or complaints"]. [Any other firm commitments.]
>
> **How a person checks it.** Everything AI drafts is read and approved by a member of our team before it reaches you. [Name the role, for example "Our senior adviser signs off every report."]
>
> **Your data.** Our AI tools see [types of data]. We use [business-grade tools / named vendor] under contracts that do not allow your data to be used to train their models, and data is kept for [retention period] in [location]. [Link to privacy notice.]
>
> **Talking to a person.** You can always speak to a person. [Phone, email, or "type 'person' in the chat".]
>
> **If something goes wrong.** Tell us at [contact]. We will look into it, put it right, and tell you what we changed. You can also complain about how we use your data at [complaints route].
>
> *Last reviewed: [DD Month YYYY].*

**Before publishing, check:**
- [ ] Every statement is true today.
- [ ] Word count is between 150 and 250.
- [ ] The "where we do not" commitments match the decision log.
- [ ] The data statement matches the vendor's current terms and the DPIA.
- [ ] The complaints route works (send a test).
- [ ] The owner has approved the wording.

---

## Part G: Review record

| Review date | Reviewed by | Changes | Next review |
|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] |

## Attribution

The five principles are from the UK government's white paper "A pro-innovation approach to AI regulation". The decision log fields are adapted from the UK government's Data and AI Ethics self-assessment tool, and the headings of the public statement are modelled on the Algorithmic Transparency Recording Standard. These contain public sector information licensed under the Open Government Licence v3.0. No endorsement by the government is implied.
