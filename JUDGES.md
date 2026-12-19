# Nakhlati (نخلتي) – For the judges

Everything you need to check our working MVP, in one place.

**Try it now:** https://hadhi-bo.github.io/nakhlati/ (works on a phone, no login, no install)
**Demo video (about 70 s):** [`media/nakhlati-demo.mp4`](media/nakhlati-demo.mp4)
**Full project write-up:** [`README.md`](README.md) · **User tests:** [`docs/testing.md`](docs/testing.md) · **Plan:** [`docs/plan.md`](docs/plan.md)

---

## 1. What is real and what is not

| Part | Status | Where to see it |
|---|---|---|
| **Adoption page** | **Live and working.** You can choose a palm, name its plaque, pick full adoption or the AED 150 gift box, and send a real adoption request on WhatsApp. | [`palms.html`](palms.html) and [`nakhlati.js`](nakhlati.js), live link above |
| **WhatsApp adoption request** | **Real.** The message really opens in WhatsApp, ready to send. | `openAdopt()` in `nakhlati.js` |
| **User tests** | **Real.** 2 testers (an engineer and a university student), recorded by role. | [`docs/testing.md`](docs/testing.md) |
| **The 6 palms, their stories and photos** | **Examples.** Every card is labelled "Example". Real palms and stories will be recorded with the pilot farm family, with their permission. | – |
| **Pilot farm ("Farm Number One")** | **Not confirmed yet.** We are contacting Liwa farms now. | – |
| **"Farm Number One" counter** | **Demo only.** It counts adoptions made in your browser session and resets when you reload. The target of 250 palms is an example. | `updateCounter()` in `nakhlati.js` |
| **Payments** | **None.** The page takes no payment. In the pilot, the adopter pays the farmer's own account directly; the team never holds money. | – |
| **Prices** (AED 350–500, gift box AED 150) | **Draft**, based on what testers said they'd pay (AED 450 and AED 150). To be agreed with the farmer. | [`docs/testing.md`](docs/testing.md) |

## 2. Hardware

Nakhlati has **no hardware**. It is a service: a web page, WhatsApp, and people on the farm. The physical parts of the pilot are a **plaque on each adopted palm** and **date boxes**. We don't have photos of these yet, because the pilot farm isn't confirmed.

## 3. How it works (data flow)

```mermaid
flowchart LR
    V[Visitor or gift buyer<br/>phone] -->|opens| P[Nakhlati page]
    P --> C[Choose a palm<br/>ID, variety, story]
    C --> F[Adoption form<br/>plaque name, full or gift box,<br/>for me / gift / company, harvest-day invite]
    F --> R[Adoption request<br/>text built on the page]
    R -->|wa.me share link| T[Nakhlati team<br/>students running the pilot]
    T -->|confirms palm,<br/>sends payment details| V
    V -->|pays directly| FM[Farmer's own account]
    T --> G[Palm guardians<br/>Liwa youth, paid]
    G -->|plaque photo within a week,<br/>family video, updates| V
    FM -->|Ramadan box Feb,<br/>fresh dates Jul-Aug| V
    V -->|harvest day at the<br/>Liwa Date Festival| FM
```

### How the data is structured

**One palm** (the `palms` array in `nakhlati.js`; in the pilot this becomes one record per real palm, filled in by the palm guardians):

| Field | Example | Meaning |
|---|---|---|
| `id` | `P-02` | the number on the palm's plaque |
| `name` | `Example palm 2` | the palm's name, chosen with the family |
| `variety` | `Khenaizi` | date variety |
| `age` | `about 20 years` | rough age |
| `story` | `how this palm survived...` | the family's story, recorded in their own words |
| `price` | `450` | AED per season |

**One adoption request** (the text sent on WhatsApp):
```
Nakhlati adoption request
Palm: Example palm 2 (P-02), Khenaizi
Plaque name: The Al Mansouri family
Type: A gift
Harvest day invite: Yes
Option: Gift box – AED 150
```
It's plain text on purpose: the team can read it on any phone, and no personal data is stored by the page.

## 4. Technical notes

- The site is plain HTML, CSS and JavaScript: 7 pages (`index.html`, `palms.html`, `year.html`, `what-you-get.html`, `trust.html`, `impact.html`, `status.html`) sharing one stylesheet (`site.css`) and one script (`nakhlati.js`). No framework, no server, no build step and no database. It runs on GitHub Pages or straight from the files.
- `render()` draws the palm cards from the `palms` array, so swapping in real palms only means editing that array.
- `openAdopt(id)` opens the adoption form, builds the request text and opens `https://wa.me/<number>?text=<request>`. `TEAM_WHATSAPP` is empty in the public repo, so WhatsApp asks who to send it to; in the pilot it holds the team's number. A **Copy request** button is there for people without WhatsApp.
- User input (the plaque name) is escaped with `escapeHTML()` before it's shown.
- The adopted palms are kept only in memory (a `Set`), so nothing about the visitor is saved on the device.

**Run it:** open the live link, or download the repo and open `index.html` in any browser.

**Try these:**
1. Scroll through "A year with your palm" and "Farm Number One".
2. Press **Adopt** on any palm, type a plaque name, choose **Gift box – AED 150**, and confirm.
3. The counter goes up and the palm shows "Adopted".
4. Press **Send my request on WhatsApp** → WhatsApp opens with the request ready to send.
5. Read "What you get" (amounts in kg) and "How you'll know your palm is real".

## 5. Novelty: what is new, and where to see it

Adopting a tree is **not** new: olive-tree adoption exists in Italy, and other date-farm membership ideas exist. We say so in the README. What we add:

1. **One specific, named palm with its family's story in their own voice**, not a share of a farm's harvest (the palm cards and the `story` field).
2. **A season that follows the palm's own year** and ends at the Liwa Date Festival harvest day, so people come back to Liwa outside the winter festival ("A year with your palm" section).
3. **Paid local youth as palm guardians**, plus a youth fund taken from every adoption ("Who in Al Dhafra gains" section, [`docs/plan.md`](docs/plan.md)).
4. **One farm at a time, in public**: "Farm Number One" with a counter, so adopters see a whole family farm being supported (counter section).
5. **Trust built in, because testers asked for it**: a plaque photo within a week, a family video, the farmer's name and location after confirming, and visits ("How you'll know your palm is real" section, [`docs/testing.md`](docs/testing.md)).
6. **Money goes straight to the farmer.** The team never holds customer money (the payment note in the adoption form).

## 6. Work history

The repo was built over several commits from Milestone 2 onwards: the page and plan, the WhatsApp request flow, changes after user tests (payment steps, team, gift box), "what you get" and trust sections, the README and demo video, and this file. See the [commit history](https://github.com/Hadhi-bo/nakhlati/commits/main).

## 7. Screenshots

| Season and palms | Farm Number One counter | Trust and who gains |
|---|---|---|
| ![Season and palms](media/screen-season-and-palms.jpg) | ![Counter](media/screen-farm-counter.jpg) | ![Trust](media/screen-trust-and-gains.jpg) |
