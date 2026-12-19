# Nakhlati (نخلتي, "my palm") – Adopt a Liwa Palm

> **Final submission (Team Al-Waha):** see [SUBMISSION.md](SUBMISSION.md) for the demo video, pitch deck, what already exists and AI tools used.

**Community project – Al Dhafra, UAE**

Visitors to Liwa adopt a specific, named palm on a Liwa family farm and pay upfront. Through the year they receive its dates, hear its story in the voice of the family that grew it, and are invited back for the harvest. The farmer gets off-season income and direct customers, and local young people are paid to record the stories, host visits and deliver the harvest.

- **For the judges (what works, what is real, how to run it):** [`JUDGES.md`](JUDGES.md)
- **Try it (live):** https://hadhi-bo.github.io/nakhlati/
- **Demo video:** [`media/nakhlati-demo.mp4`](media/nakhlati-demo.mp4)
- **User tests:** [`docs/testing.md`](docs/testing.md)

---

## 1. The problem

- **Place:** the date farms and farming communities of Liwa, Al Dhafra.
- **Who it's for:** Liwa's farming families, and young people from the region. The paying users are visitors to Liwa and people across the UAE who buy gifts.
- **The problem:**
  - **Farm income is seasonal.** Farmers earn mainly around the short harvest. Abu Dhabi's own soil survey reports about 8,000 farms abandoned because of salinity [1], so farms on the edge need income that doesn't depend on one week a year.
  - **Visitors leave with nothing that lasts.** The Liwa International Festival drew more than 700,000 visitors this year [2], and the Liwa Date Festival about 80,000 visitors with more than 465 farmers competing [3]. When the season ends, the connection between those visitors and Liwa's farms ends too.
  - **Heritage isn't turned into income.** Liwa is the ancestral home of the Bani Yas [4], but there are few ways for local young people to earn from the region's farms and stories.

## 2. What we built and how it works

**The adoption page (working MVP):** https://hadhi-bo.github.io/nakhlati/

1. A visitor sees **the year with their palm**: adopt in December, a Ramadan box in February, farm updates in spring, harvest day and the Liwa Date Festival in July, the summer harvest delivered, renew next December.
2. They see **Farm Number One**: one family farm, with a counter of how many of its palms have been adopted.
3. They **choose a palm**, put a name on its plaque, choose a full adoption or a **AED 150 gift box**, and say who it's for (themselves, a gift, or a company).
4. They see **what they get** (planned amounts in kg) and **how they'll know the palm is real**.
5. They **send a real adoption request to our team on WhatsApp**. No payment is taken on the page. We confirm on WhatsApp, and payment goes directly to the farmer.

**How the model works in the pilot**
| Step | What happens |
|---|---|
| At the festival | A QR code at a stand or on the palms opens the page. The visitor picks a palm and sends a request |
| Confirmation | The team replies on WhatsApp, confirms the palm, and gives the farmer's payment details |
| Within a week | A photo of the palm with the adopter's plaque, and the family's story |
| February | Ramadan box (about 1 kg of the farm's dried dates) |
| July–August | Harvest day in Liwa and the summer share (about 5 kg of the palm's fresh dates) |
| Next December | Renew, and the season starts again |

**Who runs it:** our student team runs the page and the WhatsApp line. 1–2 young people from Liwa act as paid **palm guardians**: they record the family stories, photograph the plaques, send updates and help on harvest day.

## 3. How real people tested it

Full records: [`docs/testing.md`](docs/testing.md)

| Tester (role) | What they did | What they said | What we changed |
|---|---|---|---|
| Engineer | Explained the idea, adopted a palm, reached the WhatsApp step | Understood it in one sentence. Would pay AED 450. Didn't send the request: unclear how and when payment happens, and who "the team" is. Wants real photos, the farmer's name, a family video, and a plaque photo | Payment steps and "what happens next" explained; team named; trust section added; plaque photo promised within a week |
| University student | Explained the idea, adopted a palm, reached the WhatsApp step | Understood it as "a gift you can give to someone." Would pay AED 150; price high for a student. Unsure what happens after WhatsApp. Wants real photos, a family video, reviews | AED 150 gift box added; "what happens next" added; trust section added |

**What we learned**
1. **The idea is understood without explanation.** Every tester described it correctly in one sentence.
2. **Gifting is the main use**, and the family's story is what interests people.
3. **Two price levels are needed** (AED 150 and AED 350–500), so we added the gift box.
4. **Trust is the barrier.** Nobody sent the request yet. The fix is a real farm, real photos and the farmer's voice. That's our main next step, and the page now says exactly what every adopter will receive.

## 4. Changes since Milestone 3

| Feedback from testers | Change |
|---|---|
| "How and when do I pay?" | Explained on the adoption form and the last screen: nothing is paid on the page; payment goes directly to the farmer after we confirm on WhatsApp |
| "Who is the team? What happens after WhatsApp?" | The last screen names the team (the students running the pilot) and says we reply within a day |
| "Too expensive for a student" | New **AED 150 gift box** option |
| "How much do I actually get?" | New **What you get** section with planned amounts in kg |
| "How do I know the palm is real?" | New **How you'll know your palm is real** section: plaque photo, family video, farmer and location after confirmation, visits |
| Companies as buyers | New company option (10+ palms as staff Ramadan gifts) |

## 5. What's new about it (novelty)

- **What already exists:**
  - tree-adoption schemes abroad, for example olive-tree adoption in Italy, where adopters receive oil from their tree, and My Tree, where you adopt a tree and receive its produce;
  - Nakhla (Iraq), a palm-care subscription for people who already own palms;
  - Dubai's Charity Oasis Park, where people donate a palm to a charity park;
  - farm memberships with a share of the harvest, online date shops and festival sales in the UAE.
- **What is new here:**
  - **one specific, named palm on a named Liwa family farm, with the family's story in their own voice.** You're not buying dates, you're joining a family's palm for a season;
  - **the season follows Liwa's own calendar**, ending at the Liwa Date Festival in July, so adopters have a reason to come back outside the winter festival;
  - **local youth are paid as palm guardians and own the story archive**;
  - **"Farm Number One":** adoptions are concentrated on one farm at a time, so the money visibly keeps a real farm going.
- **How Nakhlati differs:** it is for visitors and gift buyers (not palm owners), the money goes to a named family farm (not a charity park), and every season ends with a return visit to Liwa.

## 6. Feasibility and impact

**Costs per adoption (estimates, to confirm with suppliers):**
| Item | Estimated cost (AED) |
|---|---|
| Weatherproof QR plaque | 15–25 |
| Gift packaging | 10–20 |
| Delivery inside the UAE (per box, 2 boxes) | 50–70 |
| Palm guardian fee (story, photo, updates) | 30–50 |
| **Total running cost** | **about 105–165** |

At AED 450, the remainder (about AED 285–345) goes to the farmer and a 5–10% youth fund, before the dates themselves are counted. All figures will be replaced with the pilot farmer's real numbers.

**Tools:** the page runs on free hosting (GitHub Pages) and WhatsApp, so there is no software cost.

**Who benefits:**
- **farmers:** income paid upfront, in the off-season;
- **young people from Liwa:** paid, year-round roles;
- **the region:** visitors who return in July, and a youth fund.

**Worked example (not a result):** if 20 palms on one farm are adopted at the draft price of AED 450, about **AED 9,000 reaches that family farm upfront, in the off-season**, before costs and the youth-fund share.

**Path after the hackathon:**
- **Launch:** one pilot farm with real palms, photos and recorded family stories; a QR plaque linking to each palm's page; payments to the farmer through a licensed payment provider.
- **Next:** a "My palm" page with updates for each adopter, more farms on one platform, and farm visits around harvest day.
- **Who pays to keep it running:** yearly adoption fees renewed each December, gift boxes and company orders, and a small fee per adoption to cover running costs.

## 7. Honest status

- **Working:** the adoption page, both price options, the WhatsApp request, the season, the trust and "what you get" sections.
- **Not yet:** a confirmed pilot farm. The palms, stories and the 250-palm counter on the page are **examples** until then. No payment has been taken from anyone.

## Repository structure

| Path | What it is |
|---|---|
| `index.html` and the other `.html` pages | The website (working MVP): home, palms, year, what you get, trust, impact, status |
| `nakhlati.js` | Palms, adoption form and WhatsApp request |
| `site.css`, `fonts/` | Shared design and fonts |
| `media/nakhlati-demo.mp4` | Demo video of the page |
| `docs/testing.md` | Test script, questions and the record of every test |
| `docs/plan.md` | Model, season, youth roles, proof metrics, risks |

## Sources

1. Abu Dhabi soil salinity survey, presented at the FAO Global Symposium on Salt-Affected Soils (2023): https://fao.org/fileadmin/user_upload/GSP/GSOWA23/GSOWA23_Presentations/DAY_2/Theme2-03-_Bayan_Athamneh-GSOWA23-_Abu_Dhabi_s_Integrated_Approach.pdf
2. Emirates 24|7, "Why you should visit Liwa and Tal Moreeb this winter" (2026): https://www.emirates247.com/uae/why-you-should-visit-liwa-and-tal-moreeb-this-winter-even-if-youre-not-an-off-roader/5852
3. Gulf News, "Abu Dhabi date festivals draw 180,000 visitors and 1,500 farmers" (2026): https://gulfnews.com/uae/abu-dhabi-date-festivals-draw-180000-visitors-and-1500-farmers-1.500649941
4. Abu Dhabi Culture, "Liwa Oasis": https://abudhabiculture.ae/en/Cultural-Heritage/Tangible/Cultural-Landscapes-And-Oases/Liwa-Oasis

## Use of AI tools

We used Claude (Anthropic) to help with research, writing and code, and an AI voice (Kokoro) for the demo video. See [AI_TOOLS.md](AI_TOOLS.md). All farmer contact, user testing and field work is done by the team.
