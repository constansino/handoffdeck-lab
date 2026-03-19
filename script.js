const presets = {
  finalDelivery: {
    name: "Final Delivery",
    signal: "The main work is done and you need a polished final package instead of a loose asset drop.",
    email:
      "Everything is ready from my side. I want to hand this over in a way that makes the assets, next steps, and support boundaries easy to understand at a glance.",
    note:
      "Final delivery is ready. I am packaging the key assets and usage notes so the handoff stays clean.",
    assets:
      "Suggested frame: name what files are included, where they live, and what the client should do with them first.",
    walkthrough:
      "Suggested walkthrough: recap the outcome, show where the assets live, explain the first usage step, and flag any watch-outs.",
    maintenance:
      "If support is optional after handoff, present it as a distinct next layer rather than something implied inside the original fee.",
  },
  launchReady: {
    name: "Launch Handoff",
    signal: "The project is going live and the client needs a cleaner pre-launch or post-launch handoff.",
    email:
      "The launch package is ready. I want to make the transition clean by separating the live assets, the immediate next checks, and what support remains after go-live.",
    note:
      "Launch handoff is ready. I am organizing the live assets and final checks so nothing gets lost in the last step.",
    assets:
      "Suggested frame: list launch files, links, credentials, owners, and the first post-launch checks.",
    walkthrough:
      "Suggested walkthrough: confirm live status, review key files or links, show ownership, and outline the first 24 to 72 hours.",
    maintenance:
      "If the launch creates a monitoring or optimization need, name that as a separate offer instead of leaving support implied.",
  },
  training: {
    name: "Training Closeout",
    signal: "The client needs guidance, a walkthrough, or enablement before the handoff feels usable.",
    email:
      "The work itself is complete. I also want to make sure the team can actually use it without friction, so I am packaging the handoff with training notes and the simplest first actions.",
    note:
      "The asset package is ready, and I am pairing it with training notes so the team can use it cleanly.",
    assets:
      "Suggested frame: separate the asset itself from any guide, tutorial, or usage note the client needs to apply it well.",
    walkthrough:
      "Suggested walkthrough: show what changed, how to use it, where questions usually appear, and who owns it internally.",
    maintenance:
      "If extra training or later support is available, make it a separate add-on rather than expanding the closeout informally.",
  },
  partnerPass: {
    name: "Partner Pass-Off",
    signal: "The work is being handed from you to another team, partner, or internal operator.",
    email:
      "The handoff here matters as much as the work itself, so I want to pass this over with a clear map of assets, responsibilities, and any dependencies the next team should know.",
    note:
      "I am packaging this so the next team inherits clarity, not just files.",
    assets:
      "Suggested frame: explain ownership, source locations, dependencies, and any sensitive or easy-to-miss context.",
    walkthrough:
      "Suggested walkthrough: show where things live, what the next team should touch first, and what should not be changed casually.",
    maintenance:
      "If partner support or transition help is available, position it as a defined bridge rather than an open-ended promise.",
  },
 archive: {
    name: "Archive And Close",
    signal: "The project is ending with no ongoing support, so the final closeout needs to feel complete and bounded.",
    email:
      "This wraps the active project from my side. I want the archive to feel complete, usable, and clearly separated from any future work that may happen later.",
    note:
      "The project archive is ready. I am closing it out with the final assets and the cleanest next references.",
    assets:
      "Suggested frame: explain what is archived, what is final, and what future work would require a new scope.",
    walkthrough:
      "Suggested walkthrough: recap what was delivered, where it now sits, and what future updates would fall outside the finished project.",
    maintenance:
      "If there is no continued support, make that explicit in a calm way so the closeout does not leave open assumptions.",
  },
};

const clientLabels = {
  founder: "founder",
  marketing: "marketing team",
  agency: "agency partner",
  operator: "operator",
};

const projectLabels = {
  brand: "brand or design work",
  web: "website or landing page",
  content: "content or messaging work",
  growth: "growth or marketing sprint",
};

const handoffLabels = {
  email: "email with links",
  doc: "document handoff",
  call: "live walkthrough",
  loom: "Loom or video handoff",
};

const toneLines = {
  calm: "Keep the tone calm, polished, and orderly.",
  warm: "Keep the tone warm and appreciative without losing structure.",
  firm: "Keep the tone firm and boundary-safe.",
  direct: "Keep the tone direct and operational.",
};

const firmnessLines = {
  1: "Use very soft structure.",
  2: "Use light structure and keep the handoff easy to absorb.",
  3: "Use balanced structure and make the package legible.",
  4: "Use firm structure and name support boundaries clearly.",
  5: "Use direct structure and separate future work from final delivery hard.",
};

const emphasisMap = {
  assets: "what assets are included",
  usage: "how to use or access them",
  support: "what support ends or continues",
  nextstep: "the next operating step",
  maintenance: "the optional maintenance path",
};

const presetSelect = document.getElementById("preset");
const presetGrid = document.getElementById("presetGrid");
const form = document.getElementById("handoffForm");
const firmnessInput = document.getElementById("firmness");
const firmnessValue = document.getElementById("firmnessValue");
const sampleButton = document.getElementById("sampleButton");
const walletAddress = document.getElementById("walletAddress");
const copyWalletButton = document.getElementById("copyWalletButton");

const emailTitle = document.getElementById("emailTitle");
const noteTitle = document.getElementById("noteTitle");
const assetsTitle = document.getElementById("assetsTitle");
const emailText = document.getElementById("emailText");
const noteText = document.getElementById("noteText");
const assetsText = document.getElementById("assetsText");
const walkthroughText = document.getElementById("walkthroughText");
const maintenanceText = document.getElementById("maintenanceText");
const paymentText = document.getElementById("paymentText");

function selectedEmphasis() {
  return [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => emphasisMap[input.value]);
}

function state() {
  return {
    presetKey: presetSelect.value,
    clientType: document.getElementById("clientType").value,
    projectType: document.getElementById("projectType").value,
    handoffMode: document.getElementById("handoffMode").value,
    tone: document.getElementById("tone").value,
    firmness: Number(firmnessInput.value),
    emphasis: selectedEmphasis(),
    context: document.getElementById("context").value.trim(),
  };
}

function firmnessLabel(level) {
  if (level <= 2) return "Soft";
  if (level === 3) return "Balanced";
  if (level === 4) return "Firm";
  return "Direct";
}

function renderPresetCards(activeKey) {
  presetGrid.innerHTML = "";

  Object.entries(presets).forEach(([key, preset]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `preset-card${activeKey === key ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">Preset</p>
      <h3>${preset.name}</h3>
      <strong>${preset.signal}</strong>
    `;

    card.addEventListener("click", () => {
      presetSelect.value = key;
      update();
    });

    presetGrid.appendChild(card);
  });
}

function emphasisLine(items) {
  if (!items.length) {
    return "Keep the handoff focused on making the final package usable and bounded.";
  }

  return `Emphasize ${items.join(", ")}.`;
}

function contextLine(note) {
  if (!note) {
    return "Context: make the closeout feel like a system, not a folder drop.";
  }

  return `Context: ${note}.`;
}

function buildReply(base, data, mode) {
  const closeLine =
    mode === "maintenance"
      ? "Separate ongoing help from completed delivery so future support stays optional and priced."
      : "Close with one clean next action the client can take after receiving the package.";

  return [
    base,
    "",
    `Client: ${clientLabels[data.clientType]}. Project: ${projectLabels[data.projectType]}. Handoff format: ${handoffLabels[data.handoffMode]}.`,
    toneLines[data.tone],
    firmnessLines[data.firmness],
    emphasisLine(data.emphasis),
    contextLine(data.context),
    closeLine,
  ].join("\n");
}

function buildOutput(data) {
  const preset = presets[data.presetKey];
  const email = buildReply(preset.email, data, "email");
  const note = buildReply(preset.note, data, "note");
  const assets = buildReply(preset.assets, data, "assets");
  const walkthrough = buildReply(preset.walkthrough, data, "walkthrough");
  const maintenance = buildReply(preset.maintenance, data, "maintenance");

  const payment = [
    "Preferred settlement: USDT or ETH to 0xB3e9568A9cbB624403743340358c85CCce130893",
    "",
    "Use this wallet for handoff template packs, training kits, or custom maintenance-offer systems.",
  ].join("\n");

  return { preset, email, note, assets, walkthrough, maintenance, payment };
}

function update() {
  const data = state();
  const result = buildOutput(data);

  firmnessValue.textContent = firmnessLabel(data.firmness);
  emailTitle.textContent = `${result.preset.name} email`;
  noteTitle.textContent = `${result.preset.name} note`;
  assetsTitle.textContent = `${result.preset.name} assets`;
  emailText.textContent = result.email;
  noteText.textContent = result.note;
  assetsText.textContent = result.assets;
  walkthroughText.textContent = result.walkthrough;
  maintenanceText.textContent = result.maintenance;
  paymentText.textContent = result.payment;

  renderPresetCards(data.presetKey);
}

function fillPresetOptions() {
  Object.entries(presets).forEach(([key, preset]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = preset.name;
    presetSelect.appendChild(option);
  });
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function loadSample() {
  presetSelect.value = randomChoice(Object.keys(presets));
  document.getElementById("clientType").value = randomChoice(Object.keys(clientLabels));
  document.getElementById("projectType").value = randomChoice(Object.keys(projectLabels));
  document.getElementById("handoffMode").value = randomChoice(Object.keys(handoffLabels));
  document.getElementById("tone").value = randomChoice(Object.keys(toneLines));
  firmnessInput.value = String(1 + Math.floor(Math.random() * 5));
  document.getElementById("context").value = randomChoice([
    "The final asset set is done, but the client still needs a cleaner map of what goes where.",
    "Launch is complete and you want to separate the delivered package from any future support.",
    "Another team will inherit the work, so the handoff needs better ownership and context notes.",
  ]);

  [...form.querySelectorAll('input[type="checkbox"]')].forEach((checkbox) => {
    checkbox.checked = Math.random() > 0.5;
  });

  update();
}

async function copyText(button, text) {
  const original = button.textContent;
  await navigator.clipboard.writeText(text);
  button.textContent = "Copied";
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

fillPresetOptions();
presetSelect.value = "finalDelivery";

form.addEventListener("input", update);
form.addEventListener("change", update);
sampleButton.addEventListener("click", loadSample);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    copyText(button, target.textContent);
  });
});

copyWalletButton.addEventListener("click", () => copyText(copyWalletButton, walletAddress.textContent));

update();
