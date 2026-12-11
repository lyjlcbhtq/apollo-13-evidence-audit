const element = id => document.getElementById(id);
const liveWorkbench = "https://lyjlcbhtq.github.io/apollo-13-flight-recorder/";
const compactLayout = window.matchMedia("(max-width: 740px)");
const caseNames = {
  P1: "Launch and destination",
  P2: "Service module damage",
  P3: "Crew assignments",
  N1: "The photographer",
  N2: "Launch pad",
  N3: "Recovery ship",
};

let cases = [];
let selected = 0;
const savedReviews = { first: new Map(), revised: new Map() };
let reviews = savedReviews.revised;
const reports = new Map();
const caseButtons = [];

function showRatio(id, numerator, denominator) {
  const value = element(id);
  const total = document.createElement("span");
  total.textContent = " / " + denominator;
  value.replaceChildren(document.createTextNode(String(numerator)), total);
  value.parentElement.style.setProperty("--portion", (100 * numerator / denominator) + "%");
}

function sourceRow(record, index) {
  const row = document.createElement("li");
  if (index !== undefined) {
    const number = document.createElement("span");
    number.className = "source-index";
    number.textContent = "[" + index + "]";
    row.append(number);
  }
  const info = document.createElement("div");
  info.className = "source-info";
  const link = document.createElement("a");
  link.className = "source-link";
  link.href = record.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = record.sourceTitle;
  const pointer = document.createElement("span");
  pointer.className = "source-locator";
  pointer.textContent = [record.title, record.locator].filter(Boolean).join(" · ");
  info.append(link, pointer);
  row.append(info);
  return row;
}

function showReturnedSources(record) {
  const cited = new Set(Array.from(record.answer.matchAll(/\[(\d+)\]/g), match => Number(match[1])));
  const primary = [];
  const related = [];
  record.evidence.forEach((source, index) => {
    const list = cited.has(index + 1) ? primary : related;
    list.push(sourceRow(source, index + 1));
  });
  element("citations").replaceChildren(...primary);
  element("other-records").replaceChildren(...related);
  element("other-label").textContent = related.length + " other retrieved " + (related.length === 1 ? "record" : "records");
  element("other-evidence").open = false;
  element("other-evidence").hidden = related.length === 0;
}

function updateIndex() {
  element("review-count").textContent = reviews.size + " of " + cases.length + " reviewed";
  caseButtons.forEach((button, index) => {
    const record = cases[index];
    const reviewed = reviews.has(record.id);
    button.setAttribute("aria-current", String(index === selected));
    button.setAttribute("aria-label", "Case " + (index + 1) + ", " + (caseNames[record.id] || record.question) + (reviewed ? ", reviewed" : ""));
    button.querySelector(".check-state").textContent = reviewed ? "✓" : "";
  });
}

function showReview(announce = false) {
  const record = cases[selected];
  const choice = reviews.get(record.id);
  element("answers").setAttribute("aria-pressed", String(choice === "answers"));
  element("insufficient").setAttribute("aria-pressed", String(choice === "insufficient"));
  element("reference").hidden = !choice;
  element("case-progress").textContent = choice ? "Assessment recorded" : "Choose an assessment to reveal the verdict";
  if (!choice) return;

  const expectedChoice = record.kind === "answerable" && record.pass ? "answers" : "insufficient";
  const agreement = choice === expectedChoice ? "Your assessment agrees with the reference." : "Your assessment differs from the reference.";
  element("verdict-result").textContent = record.pass ? "Retriever passed" : "Retriever failed";
  element("verdict-result").dataset.pass = String(record.pass);
  element("verdict").textContent = record.verdict;
  element("comparison").textContent = agreement;
  element("expected-label").textContent = record.kind === "answerable" ? "Expected facts" : "Expected response";
  element("expected").replaceChildren(...record.expected.map(fact => {
    const item = document.createElement("li");
    item.textContent = fact;
    return item;
  }));
  element("reference-sources").replaceChildren(...record.references.map(record => sourceRow(record)));
  if (announce) element("announcement").textContent = agreement + " Reference verdict available below. " + record.verdict;
}

function displayCase(index, moveFocus = false) {
  selected = index;
  const record = cases[index];
  element("case-number").textContent = "Case " + String(index + 1).padStart(2, "0") + " / " + String(cases.length).padStart(2, "0");
  element("case-heading").textContent = record.question;
  element("answer").textContent = record.answer;
  element("engine-status").textContent = record.status;
  const replay = new URL(liveWorkbench);
  replay.searchParams.set("q", record.question);
  element("run-query").href = replay.href;
  element("next-label").textContent = index === cases.length - 1 ? "Back to first case" : "Next case";
  element("announcement").textContent = "";
  showReturnedSources(record);
  showReview();
  updateIndex();
  if (moveFocus) {
    if (compactLayout.matches) element("case-index").open = false;
    const heading = element("case-heading");
    heading.focus({preventScroll: true});
    const position = heading.getBoundingClientRect();
    if (position.top < 0 || position.bottom > window.innerHeight) {
      heading.scrollIntoView({block: "start"});
    }
  }
}

function populateIndex() {
  const list = element("case-list");
  caseButtons.length = 0;
  list.replaceChildren();
  cases.forEach((record, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "case-button";
    const number = document.createElement("span");
    number.className = "case-sequence";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("span");
    title.textContent = caseNames[record.id] || record.question;
    const done = document.createElement("span");
    done.className = "check-state";
    done.setAttribute("aria-hidden", "true");
    button.append(number, title, done);
    button.addEventListener("click", () => displayCase(index, true));
    item.append(button);
    list.append(item);
    caseButtons.push(button);
  });
}

function setIndexLayout() {
  element("case-index").open = !compactLayout.matches;
}

for (const choice of ["answers", "insufficient"]) {
  element(choice).addEventListener("click", () => {
    reviews.set(cases[selected].id, choice);
    showReview(true);
    updateIndex();
  });
}
element("next-case").addEventListener("click", () => displayCase((selected + 1) % cases.length, true));
compactLayout.addEventListener("change", setIndexLayout);
setIndexLayout();

async function loadAudit() {
  const version = element("audit-run").value;
  const filename = version === "first" ? "./receipts.json" : "./revised-receipts.json";
  element("audit").hidden = true;
  element("load-state").hidden = false;
  element("retry").hidden = true;
  element("load-text").textContent = "Opening recorded answers…";
  try {
    if (!reports.has(version)) {
      const response = await fetch(new URL(filename, import.meta.url));
      if (!response.ok) throw new Error("Receipts unavailable");
      reports.set(version, await response.json());
    }
    if (element("audit-run").value !== version) return;
    const data = reports.get(version);
    if (!Array.isArray(data.cases) || !data.cases.length) throw new Error("Empty audit");
    const {counts} = data;
    cases = data.cases;
    reviews = savedReviews[version];
    element("raw-receipts").href = filename;
    showRatio("overall", counts.passed, counts.total);
    showRatio("factual", counts.answerablePassed, counts.answerable);
    showRatio("abstentions", counts.unanswerablePassed, counts.unanswerable);
    populateIndex();
    displayCase(Math.min(selected, cases.length - 1));
    element("audit").hidden = false;
    element("load-state").hidden = true;
  } catch {
    if (element("audit-run").value !== version) return;
    reports.delete(version);
    element("load-text").textContent = "The recorded answers could not be opened.";
    element("retry").hidden = false;
  }
}
element("retry").addEventListener("click", loadAudit);
element("audit-run").addEventListener("change", loadAudit);
loadAudit();
