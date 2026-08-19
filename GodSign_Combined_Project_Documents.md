# Part 1: Godsign Overview

**Godsign: An Indian Sign Language accessibility platform for public service counters**
*Communicate today. Learn over time. Certify forever.*

## Simple Explanation
Imagine a deaf person goes to a hospital. They communicate using Indian Sign Language (ISL), but the receptionist doesn't know ISL. The receptionist wants to help, but they can't understand each other.

Our solution is Godsign.

### Step 1 — Help Them Communicate Today
We place a tablet at the reception desk. The receptionist simply taps a button like:
* “Please show your ID.”
* “Please wait.”
* “Go to Room 5.”

The tablet instantly plays a video of that sentence in Indian Sign Language. The deaf person understands immediately.
* No interpreter is needed.
* No staff training is needed.
* Communication works from day one.

### Step 2 — Help Them Learn Over Time
* The same staff spend just 5 minutes a day learning ISL using short lessons.
* As more staff complete the lessons, the hospital earns an ISL-Friendly certificate.
* Over time, staff can communicate directly without depending on the tablet.

### Our Goal
Today, the tablet solves the communication problem.
Tomorrow, trained staff solve the problem permanently.
“Communicate today. Learn over time. Certify forever.”

## Detailed Points For Presentation & Discussion

### Problem
* Deaf people face communication barriers in hospitals, banks, police stations, and government offices.
* Staff usually don't know Indian Sign Language.
* Interpreters are rarely available.
* Existing apps focus on learning or translation, not public service accessibility.

### Our Solution
* A two-layer accessibility platform.
* Immediate communication through the ISL Counter Kit.
* Long-term adoption through staff learning and certification.

### Layer 1 — ISL Counter Kit
* Tablet placed at reception counters.
* Works completely offline.
* Staff tap a phrase.
* ISL video plays instantly.
* No interpreter required.
* No prior staff training required.
* Different phrase libraries for hospitals, banks, police stations, colleges, etc.

### Layer 2 — Learn & Certify
* Staff complete 5-minute daily ISL lessons.
* AI/webcam helps them practice signs.
* Staff earn certificates and XP.
* Institutions become “ISL-Friendly Certified.”
* Encourages long-term ISL adoption.

### Benefits
* Instant communication.
* Affordable solution.
* Easy to deploy.
* Offline support for rural areas.
* Improves accessibility.
* Creates inclusive public institutions.
* Encourages hearing people to learn ISL.

### Why It's Different
* Not just another ISL learning app.
* Not just another sign-to-text translator.
* Solves today's communication problem.
* Builds tomorrow's ISL-ready institutions.
* Combines technology, training, and certification into one ecosystem.

### Vision
Make every public service counter in India ISL-Friendly — while creating a future where staff can communicate directly in Indian Sign Language.

---

# Part 2: Written Solution Report (ISL_Bhopal_Code4Baddies_PS07 (1).pdf)

**GodSign — India's ISL Public Access Network**
Young Indians (Yi) • YUVA Future 6.0

## Cover Section
**Team Name:** Code4Baddies
**Institution Name:** Oriental Institutes of Science & Technology
**Yi Chapter:** Yi Bhopal
**City:** Bhopal, Madhya Pradesh
**Track:** Accessibility & Social Inclusion
**Problem Statement Title:** Indian Sign Language for All
**Team Member Names & Roles:** [Name 1 – Team Lead / Product], [Name 2 – Technology], [Name 3 – Research & Policy], [Name 4 – Design]
**Date of Chapter Level Round:** 8 July 2026

## 3.1 Problem Understanding
India's own Indian Sign Language Research and Training Centre (ISLRTC) — the central government body set up under the Department of Empowerment of Persons with Disabilities (DEPwD) — puts the country's deaf population at roughly 1.8 crore based on the 2011 Census. Set against that number, ISLRTC's own website reports fewer than 300 certified ISL interpreters in the entire country. That imbalance is the whole problem in one statistic: with barely one interpreter for every 15,000-plus deaf citizens, an interpreter simply will not be at the hospital counter, the bank window, or the police station when someone needs one.

So the gap shows up exactly where it hurts most — in the moments a person cannot avoid. A deaf patient trying to explain symptoms to a receptionist. A CSC operator who has never met a deaf applicant before and has no idea where to start. A police station where an FIR needs to be filed and nobody in the room shares a language. Families end up improvising: written notes, guesswork, an untrained relative pulled in to gesture back and forth. It works, sort of, but it is not communication on equal terms, and it puts the entire burden of "figuring it out" on the person who is already at a disadvantage.

Pull apart why this keeps happening and four structural gaps show up, not one: first, disability law in India is fairly strong on physical infrastructure (ramps, signage) but says very little about staff-level communication access at a counter. Second, almost every ISL product built so far — dictionaries, translator apps, learning platforms — is designed for one deaf user practicing alone, not for the hundreds of institutions where the actual conversation happens. Third, there is no reason for a hospital or bank to invest in ISL training, because nothing rewards them for it and nothing flags them if they skip it. Fourth, no one in government can currently answer the basic question of which institutions are accessible and which are not, because there is no data source that tracks it. A better dictionary app does not fix any of these four gaps — it just makes life slightly easier for the one deaf person using the app, while the institution around them stays exactly as unprepared as before.

## 3.2 Proposed Solution
**GodSign — Communicate Today. Learn Over Time. Certify Forever.**
GodSign is a two-layer ISL accessibility platform: it lets a public institution communicate with a deaf citizen right away through an offline Counter Kit, and in parallel trains that institution's own staff so the kit is eventually needed less and less.

### Solution Type
Hybrid — Product ✔ | Technology ✔ | Service ✔ | Hardware ✔ (kiosk tablet) | Platform ✔

### How It Works — Core Components
* **Layer 1 – ISL Counter Kit:** A tablet at the reception desk, loaded with categorised, pre-verified ISL video phrases (Hospital, Bank, Police, Government Office, College). Staff tap a phrase — "Please show your ID," "Take this token," "Go to Counter 3" — and the matching ISL video plays immediately. Everything is cached locally through a service-worker set-up, so it works with no internet connection at all. We deliberately avoided live AI translation here: for something like a hospital instruction, a wrong sign carries real consequences, so pre-verified human video was the safer call.
* **Layer 2 – GodSign Learn & Certify:** Staff work through 5-minute, profession-specific lessons every day — medical vocabulary for a doctor, emergency vocabulary for a police officer, banking terms for a bank clerk. A MediaPipe-based hand-tracking module watches the webcam feed and checks hand shape, movement, and completion, so the staff member gets corrected in real time instead of just watching a video passively.
* **Gamification:** XP, badges, leaderboards, and monthly challenges between departments. Training mandates tend to fade after week one without something to keep people coming back, so this layer exists mainly to fight that drop-off.
* **Institution Certification:** Once enough staff cross the training threshold, the institution earns a Bronze, Silver, or Gold ISL-Friendly badge that it can put up at the entrance, on its website, or on a government portal — a simple, visible signal citizens can actually trust.
* **Government Adoption Dashboard:** Rolls up district-wise data — staff trained, institutions certified, how often the Counter Kit is actually being used, an overall accessibility score — so administrators finally have something concrete to act on instead of guessing.

### Mapping to Root Causes (Section 3.1)
* **No enforceable communication standard** → the Counter Kit gives institutions something concrete and deployable to adopt immediately, without waiting for new legislation.
* **Tools built for individuals, not institutions** → GodSign is built around how a counter actually runs — staff rosters, shift handovers, department-wise reporting — not around a single learner's phone.
* **No incentive to become accessible** → the Bronze/Silver/Gold badge turns "we did the training" into something the institution can actually show off.
* **No government visibility into accessibility** → the dashboard is the first place DEPwD or a state disability office could go to actually see, district by district, who is accessible and who isn't.

### Target Users & Beneficiaries
The people this is ultimately for are India's roughly 5 million ISL-dependent citizens (ISLRTC, 2011 Census estimate). The institutions that would actually deploy it are government and private hospitals, banks, police stations, CSC centers, colleges and universities, railway counters, and municipal offices. Along the way, frontline staff pick up a genuinely useful, resume-worthy skill, and state and central government bodies get compliance data they currently have no way of collecting.

*(System Architecture diagram is referenced as Figure 1: GodSign system architecture — from citizen interaction to government-level policy feedback).*

## 3.3 Policy Recommendation
The Rights of Persons with Disabilities (RPWD) Act, 2016 is reasonably strong on physical accessibility — ramps, accessible toilets, signage — but it does not prescribe any standard for communication access at a public service counter. That is the specific gap this policy recommendation targets.

**What we're asking for:** DEPwD, under the Ministry of Social Justice & Empowerment, should notify a guideline requiring public-facing government service points — district hospitals, police stations, CSCs, RTOs, municipal counters — to install a certified "Communication Access Point" (a digital ISL kit or an equivalent standard) and to report staff ISL-training completion each year as part of the accessibility audits that already happen under the Accessible India Campaign. This is not a request for a brand-new compliance regime; it slots into reporting infrastructure that already exists.

DEPwD would coordinate this with State Social Welfare Departments and CSC e-Governance Services India Limited, which already runs the last-mile CSC network GodSign would plug into. To avoid needing a fresh, standalone budget line, certification tiers (Bronze/Silver/Gold) could simply be linked to CSR-eligible accessibility grants and existing Accessible India Campaign scorecards — so compliance comes with a funding incentive attached, rather than being an unfunded mandate handed down to already-stretched institutions.

## 3.4 Feasibility & Scalability

### First 90 Days
* **Days 0–30:** lock in a pilot MoU with one district hospital and one CSC; work with a deaf-welfare NGO and certified ISL interpreters to record and verify the first 100 core phrases; get the Counter Kit tablets built and shipped to site.
* **Days 30–60:** get reception staff actually using the Counter Kit day-to-day; launch a first version of GodSign Learn built on rule-based MediaPipe landmark matching rather than a full deep-learning model — cheaper to build, faster to ship, and good enough for a pilot.
* **Days 60–90:** run the first Bronze-certification audit and hand over a Dashboard v1, populated with real pilot data, to the district disability office for review.

### Rough Cost Estimate (Pilot — 5 institutions)
* **Hardware (tablets, mounts):** ≈ ₹50,000 (₹10,000 × 5 units)
* **ISL video production & interpreter verification (100 phrases):** ≈ ₹2,00,000
* **Development (Counter Kit app, Learn module, dashboard):** ≈ ₹5,00,000
* **Hosting, offline-sync infrastructure, contingency:** ≈ ₹1,50,000
* **Estimated pilot total:** ≈ ₹9,00,000 — a rough working number, not a quote; actual cost will shift depending on vendor negotiation and whether video production can be done in partnership with an NGO at lower cost.

### Required Infrastructure, Resources & Partners
* **Content authenticity:** deaf-welfare NGOs (e.g., National Association of the Deaf) and certified ISL interpreters.
* **Distribution network:** CSC e-Governance Services India Limited for Tier-2/3 reach; State Social Welfare Departments for hospital and police-station access.
* **Technology:** offline-first PWA architecture (service workers), MediaPipe hand-tracking, cloud video storage with local caching.

### Key Stakeholders & Roles
* **Government (DEPwD / State Disability Office):** policy mandate, funding linkage, certification recognition.
* **NGOs / Deaf Community:** content verification, ensuring linguistic authenticity of ISL videos.
* **Partner Institutions:** staff time for training, counter-space for kit deployment.
* **GodSign Team:** product development, dashboard, ongoing content updates.

### Scalability Roadmap
The rollout is meant to stay small on purpose, at least at first: pilot in one district with 5 institutions for the first 3 months, then expand across departments city-wide in Bhopal over the next 6–12 months. From there, a state-level MoU with the Madhya Pradesh government through the CSC-SPV network is the realistic 12–24 month goal, with national integration into DEPwD's accessibility reporting and DigiLocker-linked institution verification as the 24-month-plus horizon.

## 3.5 Innovation & Differentiation
Most ISL products in India today are consumer-facing — dictionaries, translation apps, interpreter-booking services — built around one learner or one conversation at a time. They can genuinely help that one person, but they never actually reach the counter where a deaf citizen's most urgent interactions happen, and a pure AI-translation approach adds its own risk: a mistranslated sign at a hospital reception is not a minor bug.

What we think is actually new here is the unit of adoption itself — GodSign is built around the institution, not the individual. It closes the immediate gap with verified, pre-recorded video (so there's no AI translation risk at the moment it matters), while building staff capability in the background and giving government something it has never really had: a certification and monitoring layer for ISL accessibility. As far as we've been able to find, no existing Indian product combines offline communication infrastructure, gamified profession-specific training, and public/government-facing certification into one system — which is arguably why, despite the size of the affected population, this problem is still sitting there unsolved.

## 3.6 Impact Potential
At the national level, the potential reach is close to 5 million ISL-dependent citizens (ISLRTC / 2011 Census estimate). More realistically, for a first pilot: 15–20 public counters across one district — hospital, bank, police, CSC, college — could plausibly see several thousand deaf-citizen interactions in the first year alone, which is already more direct communication access than most of these institutions have ever offered.

On measurement, the things worth actually tracking are: Counter Kit interactions per month, the share of staff completing their daily lessons, how many institutions cross into each certification tier per quarter, a simple post-interaction satisfaction rating from deaf citizens themselves, and any change in wait or resolution time at the counters where ISL communication used to be the bottleneck.

On timing, a first cohort of Bronze-certified institutions within 6 months of pilot launch feels achievable. With genuine state-government buy-in, tens of certified institutions and dashboard-based reporting flowing to DEPwD within 18–24 months is the more ambitious but still realistic target.

## Annexures
### References & Data Sources Cited
* Indian Sign Language Research and Training Centre (ISLRTC), Department of Empowerment of Persons with Disabilities, Government of India — "About Us," islrtc.nic.in. Source for the ~50 lakh (5 million) deaf-population estimate (2011 Census) and the figure of fewer than 300 certified ISL interpreters nationally.
* Rights of Persons with Disabilities (RPWD) Act, 2016 — Government of India.
* Original team concept notes: GodSign / SignSphere working document (internal).

### Supporting Material
* Figure 1 — GodSign System Architecture diagram (see Section 3.2).
* Suggested further annexures before final submission: sample ISL phrase list (100 core phrases), sample staff lesson screen mock-up, and a one-page institution onboarding checklist.

---

# Part 3: Presentation Deck Content (ISL_Bhopal_Code4Baddies_PS07.pdf)

**Team name:** Code4Baddies Bhopal
**Chapter:** Bhopal
**Track:** Accessibility & Social Inclusion
**Problem statement:** Indian Sign language for all
**GODSIGN**

## The Problem: A Right Without Infrastructure
ISL is legally recognized under the RPwD Act — but that recognition has no ground infrastructure behind it.
* **18M** — estimated ISL users in India (National Association of the Deaf, 2016) — vs. only ~5M in the undercounted 2011 Census
* **< 300** — certified ISL interpreters nationwide — roughly 1 for every 60,000+ users, and effectively zero in Tier 2/3 towns
* **~25%** — of working-age hearing-impaired Indians hold stable employment (2011 Census marginal-labor data)

### 4-Structural Gaps
1. **Policy Gap:** Disability laws mandate physical infrastructure (like ramps) but ignore communication access at service counters.
2. **Product Gap:** Current apps isolate the deaf user instead of equipping the institution where interactions actually happen.
3. **Incentive Gap:** Institutions lack mandates, rewards, or scoring systems to invest in ISL training for their staff.
4. **Visibility Gap:** The government has zero data tracking to identify which public service counters are actually accessible.

**The consequence:** A deaf citizen at a Tier 2/3 hospital, bank, or police station today has no way to be understood.

## Our Solution: GodSign
*Communicate today. Learn over time. Certify forever.*

### LAYER 1: ISL counter kit
*Offline tablet, pre-verified ISL video phrases by setting — hospital, bank, police, college*
* Staff tap a phrase, matching video plays instantly
* Works fully offline via cached service worker
* No AI translation risk — verified human video only

### LAYER 2: GodSign learn & certify
*5-minute daily, profession-specific ISL lessons for staff*
* MediaPipe hand-tracking checks form live
* Real-time correction, not passive video
* Vocabulary tailored to each role

### Gamification & Certification
* **Gamification:** XP, badges, leaderboards and monthly department challenges keep staff engaged past the week-one drop-off point
* **Certification:** Institutions earn Bronze, Silver, or Gold ISL-friendly status once staff cross the training threshold — visible at the entrance

### Government adoption dashboard
District-wise staff trained, institutions certified, kit usage and an overall accessibility score for DEPwD to act on.

### How it Works (Flow)
**Deaf citizen visits institution -> Reception / service counter (No interpreter needed)**
* **Layer 1 : ISL Counter Kit:** Offline, pre-verified videos ➔ Instant Communication
* **Layer 2 : Learn & Certify:** Webcam-based hand tracking ➔ XP, badges, leaderboards ➔ Engagement & retention
* **Government adoption dashboard:** ➔ District-wise accessibility data

## POLICY ASK
### The Legislative Gap: RPWD Act, 2016
The Act is reasonably strong on physical accessibility (ramps, signage), but it prescribes absolutely no standard for communication access at public service counters.

* **Executive Network:** DEPwD coordinates with State Social Welfare Departments and plugs into the massive last-mile network of CSC e-Governance Services India.
* **Funding Strategy:** Link Bronze/Silver/Gold certification tiers to CSR-eligible accessibility grants. Compliance comes with a funding incentive, preventing unfunded mandates for stretched institutions.

### The GodSign Policy Ask
* **Status Quo:** No uniform infrastructure requirement for deaf citizen At hospitals, police, or CSCs. No mechanism to track staff communication readiness; relies on untracked individual goodwill.
* **The Core DEPwD Mandate:** DEPwD should notify a guideline requiring public-facing government service points to install a certified "Communication Access Point" (e.g., digital ISL kit). Report staff ISL-training completion yearly as part of the existing Accessible India Campaign audits. (No brand-new compliance regime needed).

## Feasibility & Implementation
### ROUGH WORK ESTIMATION (Estimated Pilot Total ≈ ₹9,00,000)
* Hardware (tablets, mounts) [₹10k × 5]: ≈ ₹50,000
* ISL video prod. & interpreter verification: ≈ ₹2,00,000
* Dev (Counter Kit, Learn module, dashboard): ≈ ₹5,00,000
* Hosting, offline-sync infra, contingency: ≈ ₹1,50,000

### FIRST 90 DAYS (PILOT)
* **Days 0-30:** Lock MoUs (1 hospital, 1 CSC). Record & verify first 100 core phrases with NGOs. Deploy Counter Kit tablets.
* **Days 30-60:** Staff activate Counter Kits. Launch pilot version of GodSign Learn (MediaPipe tracking).
* **Days 60-90:** Conduct first Bronze-certification audit. Hand over Dashboard v1 with live pilot data.

### REQUIRED RESOURCES & PARTNERS
* **Content Authenticity:** Deaf-welfare NGOs (e.g., National Association of the Deaf) & certified interpreters.
* **Distribution:** CSC e-Governance (Tier-2/3 reach); State Social Welfare Depts (hospital/police access).
* **Technology:** Offline-first PWA (service workers), MediaPipe hand-tracking, cloud video local caching.

### KEY STAKEHOLDERS
* **Government (DEPwD/State):** Policy mandate, funding linkage, and official certification recognition.
* **NGOs & Deaf Community:** Content verification ensuring true linguistic authenticity of ISL videos.
* **Partner Institutions (CSC/Hospitals):** Staff time for training and counter-space for kit deployment.

## Scalability Roadmap
* **Phase 1 - Pilot (0–3 Months):** Deploy in 1 district. Pilot across 5 institutions. Launch ISL Counter Kit & Learn Platform. Achieve first Bronze-certified institutions.
* **Phase 2 - City Expansion (6–12 Months):** Expand across Bhopal. Onboard hospitals, banks, police stations & CSCs. Increase certified institutions. Enhance analytics dashboard.
* **Phase 3 - State Scale (12–24 Months):** Partnership with Madhya Pradesh Government. Integration through CSC-SPV network. Standardize ISL accessibility across districts.
* **Phase 4 - National Rollout (24+ Months):** DEPwD Reporting. DigiLocker Verification. National ISL Certification. Accessibility Monitoring.

*From Pilot to Nationwide ISL Accessibility: 🚀 Pilot → ️ City Expansion → ️ State Scale → 🇮🇳 National Rollout*

## Core Tracking Metrics
| METRICS | FREQUENCY | MEASUREMENT GOAL |
| :--- | :--- | :--- |
| **Counter Kit Interactions** | Monthly | Track volume of direct communication access usage. |
| **Staff Lesson Completion** | Daily | Ensure active learning and steady upskilling of counter staff. |
| **Certification Tiers** | Quarterly | Track how many institutions cross into each certification level. |
| **Citizen Satisfaction Rating** | Post-Use | Simple, direct feedback from deaf citizens on interaction quality. |

## Impact Scale & Reach
* **PILOT PHASE YEAR 1:** 15-20 public counters (Hospitals, banks, police CSCs, college). Plausibly reaching thousands of deaf-citizens interactions.
* **NATIONAL POTENTIAL:** ~ 5M ISL-dependent citizens (Source: ISLRTC/ 2011 Census). National scale-up target across all states.

### Measurable Adoption Goals
* First cohort of Bronze-certified institutions.
* Proves the gamified training module translates into real-world institutional certification.
* Tens of certified institutions with State buy-in.
* Dashboard-based reporting flowing directly to DEPwD, offering unprecedented visibility.

## What’s Different
### The Unified Solution
No existing Indian product combines these three systems into one unified platform:
1. Offline Communication Infrastructure
2. Gamified Profession-Specific Training
3. Public/Government-Facing Certification

### The Institutional Shift
GodSign changes the unit of adoption: we build around the institution, not the individual.
It closes the immediate gap with verified, pre-recorded video (zero AI translation risk), while building staff capability in the background and giving the government a certification & monitoring layer for ISL accessibility.

*“While others build translation apps for individuals, GodSign builds verifiable communication infrastructure for institutions.”*

Shifting the burden of accessibility from the deaf citizen to the public system.
Questions? Thank You.
Team Code4Baddies
