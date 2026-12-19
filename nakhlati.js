/* Nakhlati: palms, adoption form and WhatsApp request.
   Shared by the Home page (3 featured palms) and the Palms page (all palms + counter).
   Prototype: the palms below are EXAMPLES. Nothing about the visitor is saved. */
(function () {
  // Example palms for the prototype. Replace with the pilot farm's real palms.
  const palms = [
    { id: "P-01", name: "Example palm 1", variety: "Khalas", age: "about 30 years",
      story: "Example story: \"My father planted this row the year the farm got its first well...\" (to be recorded with the family)",
      price: 450 },
    { id: "P-02", name: "Example palm 2", variety: "Khenaizi", age: "about 20 years",
      story: "Example story: how this palm survived the hottest summer the family remembers (to be recorded)",
      price: 450 },
    { id: "P-03", name: "Example palm 3", variety: "Fardh", age: "about 15 years",
      story: "Example story: the first palm the grandchildren helped pollinate (to be recorded)",
      price: 400 },
    { id: "P-04", name: "Example palm 4", variety: "Lulu", age: "about 25 years",
      story: "Example story: the palm the family's dates were judged by at the Liwa Date Festival (to be recorded)",
      price: 450 },
    { id: "P-05", name: "Example palm 5", variety: "Khalas", age: "about 40 years",
      story: "Example story: the oldest palm on the farm and who first tended it (to be recorded)",
      price: 500 },
    { id: "P-06", name: "Example palm 6", variety: "Barhi", age: "about 12 years",
      story: "Example story: a young palm planted after the farm's soil was restored (to be recorded)",
      price: 350 }
  ];

  // Team WhatsApp number in international format, digits only (e.g. "9715XXXXXXXX").
  // Leave empty and WhatsApp lets the visitor choose who to send the request to.
  const TEAM_WHATSAPP = "";

  // In-memory state only (prototype): resets when the page reloads.
  const adopted = new Set();
  const TOTAL_PALMS_ON_FARM = 250; // example target for Farm Number One

  const list = document.getElementById("palmList");
  if (!list) return;
  const limit = parseInt(list.dataset.limit || "0", 10);

  function palmSVG(i) {
    const hues = ["#2F5D3A", "#3F7A4C", "#2A6B45"];
    const g = hues[i % hues.length];
    return '<svg viewBox="0 0 120 150" aria-hidden="true">' +
      '<path d="M60 150 C59 120 57 95 62 62" stroke="#7A5A3A" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g fill="' + g + '"><path d="M62 62 C42 52 24 57 8 72 C28 63 45 63 62 65Z"/>' +
      '<path d="M62 62 C82 52 100 57 116 72 C96 63 79 63 62 65Z"/>' +
      '<path d="M62 62 C51 40 36 33 18 34 C36 41 50 50 61 65Z"/>' +
      '<path d="M62 62 C73 40 88 33 106 34 C88 41 74 50 63 65Z"/>' +
      '<path d="M62 62 C60 42 64 28 74 18 C68 33 65 47 63 64Z"/></g>' +
      '<g fill="#8A4B1F"><circle cx="56" cy="72" r="3.4"/><circle cx="61" cy="76" r="3.4"/><circle cx="67" cy="72" r="3.4"/><circle cx="64" cy="79" r="3"/></g></svg>';
  }

  function render() {
    const shown = limit ? palms.slice(0, limit) : palms;
    list.innerHTML = shown.map((p, i) => `
      <article class="palm-card">
        <div class="pic"><span class="tag">Example</span><span class="pid">${p.id}</span>${palmSVG(i)}</div>
        <div class="body">
          <div class="meta">${p.variety} · ${p.age}</div>
          <h3>${p.name}</h3>
          <p class="story">${p.story}</p>
          <div class="row">
            <span class="price"><b>AED ${p.price}</b> / season</span>
            ${adopted.has(p.id)
              ? '<span class="adopted">✓ Adopted</span>'
              : `<button class="btn pill" data-id="${p.id}">Adopt</button>`}
          </div>
        </div>
      </article>`).join("");
    list.querySelectorAll("button[data-id]").forEach(b =>
      b.addEventListener("click", () => openAdopt(b.dataset.id)));
    updateCounter();
  }

  function updateCounter() {
    const c = document.getElementById("count");
    if (!c) return;
    const n = adopted.size;
    c.textContent = n;
    document.getElementById("countOf").textContent = `of ${TOTAL_PALMS_ON_FARM} palms adopted`;
    document.getElementById("bar").style.width = (n / TOTAL_PALMS_ON_FARM * 100) + "%";
  }

  const bg = document.getElementById("modalBg");
  const modal = document.getElementById("modal");
  let lastFocus = null;

  function closeModal() { bg.classList.remove("open"); document.body.classList.remove("noscroll"); if (lastFocus) lastFocus.focus(); }
  bg.addEventListener("click", e => { if (e.target === bg) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && bg.classList.contains("open")) closeModal(); });

  function openAdopt(id) {
    lastFocus = document.activeElement;
    const p = palms.find(x => x.id === id);
    modal.innerHTML = `
      <button class="x" type="button" aria-label="Close" id="xBtn">×</button>
      <div class="mhead"><span class="tag">Example</span><h2 id="mTitle">Adopt ${p.name}</h2>
      <div class="meta">${p.variety} · ${p.age} · AED ${p.price} / season</div></div>
      <form id="adoptForm">
        <label for="fName">Name for the palm's plaque</label>
        <input id="fName" required maxlength="40" placeholder="e.g. The Al Mansouri family">
        <span class="lbl">Choose an option</span>
        <div class="opts">
          <label class="opt"><input type="radio" name="plan" value="full" checked><span><b>Full palm adoption</b><small>AED ${p.price} / season · plaque, story, Ramadan box, about 5 kg of fresh dates, harvest day</small></span></label>
          <label class="opt"><input type="radio" name="plan" value="gift"><span><b>Gift box</b><small>AED 150 · a smaller box of this farm's dates + the palm's story</small></span></label>
        </div>
        <label for="fType">This adoption is</label>
        <select id="fType">
          <option>For me / my family</option>
          <option>A gift</option>
          <option>For my company</option>
        </select>
        <label class="check"><input type="checkbox" id="fVisit" checked> Invite me to the summer harvest day in Liwa</label>
        <div class="actions">
          <button class="btn pill" type="submit">Confirm adoption (demo)</button>
          <button class="btn pill ghost" type="button" id="cancelBtn">Cancel</button>
        </div>
        <p class="note"><strong>How payment works:</strong> nothing is paid here. After you send your request, the Nakhlati team (the students running this pilot) messages you to confirm your palm. Payment then goes directly to the farmer's own account. Your request is only sent if you choose to send it on the next screen.</p>
      </form>`;
    bg.classList.add("open");
    document.body.classList.add("noscroll");
    document.getElementById("cancelBtn").onclick = closeModal;
    document.getElementById("xBtn").onclick = closeModal;
    document.getElementById("fName").focus();
    document.getElementById("adoptForm").onsubmit = e => {
      e.preventDefault();
      const plaque = document.getElementById("fName").value.trim();
      const visit = document.getElementById("fVisit").checked;
      const type = document.getElementById("fType").value;
      const plan = modal.querySelector('input[name="plan"]:checked').value === "gift"
        ? "Gift box – AED 150" : `Full palm adoption – AED ${p.price} / season`;
      adopted.add(id);
      render();
      modal.innerHTML = `
        <button class="x" type="button" aria-label="Close" id="xBtn">×</button>
        <div class="done">
          <div class="tick">✓</div>
          <h2 id="mTitle">${p.name} is yours this season</h2>
          <p>Plaque: <strong>${escapeHTML(plaque)}</strong></p>
          <p class="meta">Next: the palm's story arrives first, then your Ramadan box.${visit ? " You're on the list for the summer harvest day." : ""}</p>
          <ol class="next">
            <li><b>Send your request</b> to the Nakhlati team (the students running this pilot) so we can reserve this palm.</li>
            <li><b>We reply on WhatsApp within a day</b> to confirm your palm.</li>
            <li><b>You pay the farmer directly.</b> Nothing is charged before you confirm.</li>
          </ol>
          <div class="actions col">
            <button class="btn pill wa" id="waBtn">Send my request on WhatsApp</button>
            <button class="btn pill ghost" id="copyBtn">Copy request</button>
            <button class="btn pill ghost" id="okBtn">Close</button>
          </div>
          <p class="note" id="copyNote">No payment is taken here. In the pilot, payment goes to the farmer's own account.</p>
        </div>`;
      const request =
        `Nakhlati adoption request\n` +
        `Palm: ${p.name} (${p.id}), ${p.variety}\n` +
        `Plaque name: ${plaque}\n` +
        `Type: ${type}\n` +
        `Harvest day invite: ${visit ? "Yes" : "No"}\n` +
        `Option: ${plan}`;
      document.getElementById("waBtn").onclick = () =>
        window.open("https://wa.me/" + TEAM_WHATSAPP + "?text=" + encodeURIComponent(request), "_blank");
      document.getElementById("copyBtn").onclick = async () => {
        try { await navigator.clipboard.writeText(request); document.getElementById("copyNote").textContent = "Request copied. Paste it in a message to the Nakhlati team."; }
        catch (err) { document.getElementById("copyNote").textContent = "Couldn't copy automatically. Please send us the palm ID and plaque name."; }
      };
      document.getElementById("okBtn").onclick = closeModal;
      document.getElementById("xBtn").onclick = closeModal;
    };
  }

  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  render();
})();
