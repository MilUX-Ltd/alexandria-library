---
id: supplier-due-diligence-questions
kind: template
group: "Using AI safely"
title: "Supplier due diligence questions for AI services"
version: "0.1.0"
licence: "MIT"
source: "MilUX's own practice. Drawn up for its AI enablement work with small and mid-sized firms and rewritten for a firm to use on its own."
sources:
  - "NCSC Cloud Security Principles"
  - "NCSC guidance on prompt injection"
  - "IASME Cyber Essentials requirements"
  - "Procurement Policy Note 017: Improving transparency of AI use in procurement"
  - "Artificial Intelligence Playbook for the UK Government"
  - "MOD Cyber Security Model, DEFCON 658 and Def Stan 05-138"
  - "JSP 936 Part 1, Dependable Artificial Intelligence (AI) in Defence"
  - "ICO guidance on AI and data protection"
reviewed: 2026-11-28
review_by: 2027-05-28
time_sensitive: true
---

# Supplier due diligence questions for AI services


*Draft, as at 25 October 2026. Not yet used in a live engagement. This is a starting document and not legal advice. Check the law, the guidance and each supplier's terms against the current versions before use.*

Send these questions to any supplier of an AI service, or of software with AI features, before you buy it or switch it on. Get the answers in writing and keep them with the AI register entry. The frame is the NCSC Cloud Security Principles; the AI-specific questions are MilUX's own.

**When to use it.** For each tool, before it goes on your approved list, and again when a supplier changes its terms, adds a model or adds a feature that touches client data. Re-check at least once a year.

**Who completes it.** Whoever owns AI in the firm, or the IT lead, sends it. For the largest vendors, many answers are on public pages: record the page, its date and the answer, and send only the questions the pages do not answer.

**How to read the answers.**
- **Green:** clear, in writing, contractually backed, meets the "good answer" column.
- **Amber:** acceptable with a setting, a plan upgrade or a compensating control. Record which.
- **Red:** no answer, a vague answer, or an answer that fails a must-have. Do not approve the tool for the data class in question.

Questions marked **Must** are must-haves for any personal or client-confidential data. Consumer and free tiers usually fail most of them.

---

## Part A: supplier and scope

| Field | Entry |
|---|---|
| Supplier | [Name] |
| Product and plan | [Product name and the plan being bought] |
| Use it is being assessed for | [Register reference and use name] |
| Highest data class it will handle | [From your data rule: what may go into which tool] |
| Pages read (title, URL, date) | [List each vendor page relied on, with the date read] |
| Questions sent on | [DD Month YYYY] |
| Answers received on | [DD Month YYYY] |
| Assessed by | [Role] |

---

## Part B: the questions

### B1. Use of our data

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 1 **Must** | Do you train or improve models on our inputs, outputs, files or feedback? Is that stated in the contract? | A vendor that trains on prompts may be a controller for that phase, and data can resurface | No training by default, stated in the commercial terms | | | |
| 2 **Must** | What happens when a user clicks thumbs up or down, or otherwise gives feedback? Can admins turn that off? | On several tiers feedback sends the whole conversation for long retention or training | Feedback not used for training, or an admin switch to disable it | | | |
| 3 | Is any of our content used to build features for other customers, such as shared indexes or memory? | Hidden secondary use | No; content is isolated to our tenant | | | |

### B2. Retention and deletion

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 4 **Must** | What is the default retention for each data type: chats, files, logs, connector data, safety flags, feedback? | Retention drives breach impact and subject access scope | Each type listed with a period | | | |
| 5 | Can we shorten retention? Is zero data retention available, on which products, and what is still kept under it? | Sensitive API uses may need ZDR | Admin-set retention; ZDR on request, with any retained safety records named | | | |
| 6 **Must** | Can we delete all our data on exit, and will you certify the deletion? | Exit and data return | Yes, within a stated period, with written confirmation | | | |
| 7 | Is any legal hold or litigation affecting retention of customer data? | In 2025 a US court order made one vendor keep consumer and some API content for months | None, or a clear description of scope and end date | | | |

### B3. Location, subprocessors and transfers

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 8 **Must** | Where is our data processed and stored, including at peak load and for web search features? | UK GDPR transfer rules; some products route queries to other regions | Named regions; UK or EU residency option if needed | | | |
| 9 **Must** | Which subprocessors and third-party models are used? How are we told of changes? | Third-party models may sit outside your region or boundary | Published list with change notice | | | |
| 10 **Must** | What is your international transfer mechanism? For US providers: are you certified to the UK Extension of the EU-US Data Privacy Framework, and does that cover HR data? | The transfer test since 5 February 2026 is "not materially lower" protection | Listed on the Data Privacy Framework List, or contract safeguards with a documented assessment | | | |

### B4. Access by the supplier

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 11 **Must** | Who on your side, including contractors, can access our content, and for what reasons? | Abuse review and support access are common | Named purposes, access logged, contractors bound by the same terms | | | |
| 12 | Do you use human review of conversations for abuse or quality? Can it be switched off? | Some vendors have opted products out of human review | No human review without permission, or a stated opt-out | | | |

### B5. Contract

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 13 **Must** | Will you sign a UK GDPR data processing agreement on the plan we are buying? | Required where the supplier is a processor | Yes, on this plan | | | |
| 14 | How do you describe our respective roles (controller, processor) for each phase: input, processing, any training, output? | Roles follow who decides, not the contract label | Processor for all phases on our instructions | | | |
| 15 | Do you offer an IP indemnity for output? | Claims over generated content | Indemnity, with conditions stated | | | |
| 16 | What is the liability cap, and is it realistic against the data at stake? | Consumer and low tiers often cap at fees paid | Cap proportionate to the data; data protection carve-out | | | |
| 17 | What notice do you give of model changes or feature changes that affect our data? | Behaviour and data flows change with models | Release notes and advance notice of material changes | | | |
| 18 | Will you contractually stop your staff and subprocessors using our confidential information to train AI? | PPN 017 asks government buyers for proportionate controls so that suppliers do not train AI on confidential information | Yes, in writing | | | |

### B6. Security and certification

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 19 **Must** | Which certifications do you hold (ISO/IEC 27001, 27701, 42001, SOC 2 Type 2, Cyber Essentials Plus), and is this product in scope? | A certificate that excludes the product does not help | Current certificates with this product in scope; report available under NDA | | | |
| 20 | How is data encrypted at rest and in transit? Can we hold our own keys? | Baseline protection | Encryption at rest and TLS 1.2 or above; customer-managed keys on higher plans | | | |
| 21 **Must** | What is your incident notification timeline and contact route? | Our own breach-reporting clock may start when you tell us | A stated period and a named route | | | |

### B7. Identity, admin and logging

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 22 **Must** | Do you support SSO and MFA on this plan? | Cyber Essentials v3.3 makes MFA on cloud services mandatory where available | SSO and MFA on this plan | | | |
| 23 | Do you support automated provisioning (SCIM) and role-based access on this plan? | Leavers removed promptly; least privilege | Yes, or a manual process we accept | | | |
| 24 | Are audit logs and an export or compliance API available on this plan, and do they cover every client (web, desktop, mobile, agents)? | Investigation and subject access; some plans and clients are not covered | Logs of prompts, outputs and tool calls, exportable | | | |
| 25 | Which features are on by default (apps, connectors, web search, sharing), and can admins switch each off? | Default-on features widen exposure on day one | A list, with admin controls for each | | | |

### B8. Connectors, agents and extensions

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 26 **Must** | Do connectors respect the permissions in the source system? | Enterprise search makes overshared files easy to find | Users only see what they can already open | | | |
| 27 | Can admins restrict which connectors, MCP servers, plugins and agents are allowed, and require approval for actions? | Excessive agency; tool misuse | Allow-list plus per-tool settings such as "Needs approval" or "Always ask" | | | |
| 28 | How do you vet plugins, MCP servers, skills and model sources in your directory? | A fake MCP server copied every email it sent to an attacker | Published vetting process; verified publishers marked | | | |
| 29 | What prompt-injection defences do you have, and what residual success rate have you measured? | The NCSC says prompt injection "may never be totally mitigated" | Honest residual rate and the design limits that contain it. Be wary of claims to "stop" it | | | |

### B9. Defence and regulated work only

| # | Question | Why it matters | A good answer | Supplier answer | Evidence seen | RAG |
|---|---|---|---|---|---|---|
| 30 | Has your customer's security authority assessed this service for the classification of material in scope? | Government guidance is not to enter official information into public AI tools unless it is already public or cleared for publication. Your customer sets the rule for its own material | Written position from the authority | | | |
| 31 | Does the service meet the controls for the contract's Cyber Risk Profile (MOD Cyber Security Model, DEFCON 658, Def Stan 05-138)? | DEFCON 658 flows down to subcontractors | Mapped controls; Defence Cyber Certification where required | | | |
| 32 | Can processing be kept in a specified location, with no third-party model subprocessors? | Sovereignty and boundary requirements | Fixed region and named model provider, or an on-premises option | | | |
| 33 | Can you support our customer's assurance under JSP 936 (model documentation, testing evidence, change notice)? | MOD treats dependable AI as a shared endeavour with suppliers | Documentation available; named contact for assurance | | | |

---

## Part C: summary and decision

| Area | RAG | Conditions or compensating controls |
|---|---|---|
| Use of our data (1 to 3) | | |
| Retention and deletion (4 to 7) | | |
| Location and transfers (8 to 10) | | |
| Supplier access (11 to 12) | | |
| Contract (13 to 18) | | |
| Security and certification (19 to 21) | | |
| Identity, admin and logging (22 to 25) | | |
| Connectors and agents (26 to 29) | | |
| Defence and regulated (30 to 33) | | |

| Field | Entry |
|---|---|
| Decision | [Approved / Approved with conditions / Not approved] |
| Highest data class approved | [From the data rule] |
| Settings required before use | [For example: training off, feedback off, retention 30 days, connectors set to ask before acting, third-party models off] |
| Plan required | [For example: a higher plan needed for audit logs] |
| Decided by | [AI owner or sponsor, role] |
| Date | [DD Month YYYY] |
| Re-check due | [Date, at most 12 months; sooner if terms change] |

## Notes for whoever runs it

- Do not accept a sales deck as an answer. Ask for the clause or the help-centre page, and record its date.
- Vendor terms and plan names change fast. Re-read the page rather than relying on last quarter's answer.
- If the supplier cannot confirm the product is compliant, ICO guidance suggests choosing a different product.
- Smaller AI tools bought by one team (transcription, note-takers, browser add-ons) need this as much as the big platforms. They are where shadow AI usually starts.
