import { keyTerms, parts } from "/data.js?v=c1-2026-12-01-part1-video";

const blog = document.querySelector("#learning-blog");
const completeStore = "c11-enzyme-lab-mastered";
const answersStore = "c11-enzyme-lab-answers";
const readStore = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || "{}"); }
  catch { return {}; }
};
const mastered = new Set(Object.keys(readStore(completeStore)).filter((key) => readStore(completeStore)[key]));
let selectedAnswers = readStore(answersStore);
const allPoints = parts.flatMap((part) => part.points);
const questionTotal = allPoints.reduce((sum, point) => sum + point.questions.length, 0);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function renderTerm(term, index) {
  return `<button class="term-card" type="button" data-action="term" aria-expanded="false" aria-controls="term-def-${index}">
    <span class="term-number">${String(index + 1).padStart(2, "0")}</span>
    <span class="term-names"><strong>${escapeHtml(term.en)}</strong><span lang="zh-Hant">${escapeHtml(term.zh)}</span></span>
    <span class="term-plus" aria-hidden="true">+</span>
    <span class="term-definition" id="term-def-${index}" hidden>${escapeHtml(term.meaning)}</span>
  </button>`;
}

function renderQuestion(point, question, index) {
  const id = `${point.code}-${index + 1}`;
  const chosen = selectedAnswers[id];
  const answered = Number.isInteger(chosen);
  const feedback = answered
    ? (chosen === question.correct
      ? `<span class="feedback-title">Correct.</span> ${escapeHtml(question.explain)}`
      : `<span class="feedback-title">Not quite.</span> The best answer is <strong>${String.fromCharCode(65 + question.correct)}.</strong> ${escapeHtml(question.explain)}`)
    : "Choose an answer to check your thinking.";
  const options = question.options.map((option, optionIndex) => {
    const isChosen = chosen === optionIndex;
    const stateClass = answered && isChosen ? (optionIndex === question.correct ? "is-correct" : "is-incorrect") : "";
    return `<button class="answer-option ${stateClass}" type="button" data-action="answer" data-question="${id}" data-option="${optionIndex}" aria-pressed="${isChosen}">
      <span class="answer-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span>
    </button>`;
  }).join("");
  return `<section class="question-card" data-question-card="${id}" aria-labelledby="${id}-title">
    <h4 id="${id}-title"><span class="question-number">Q${index + 1}</span>${escapeHtml(question.prompt)}</h4>
    <div class="answer-list">${options}</div>
    <p class="answer-feedback ${answered ? (chosen === question.correct ? "feedback-correct" : "feedback-incorrect") : ""}" role="status" aria-live="polite">${feedback}</p>
  </section>`;
}

function renderFigure(image) {
  const largeClass = image.size === "large" ? " figure-large" : "";
  const tightClass = image.tight ? ` figure-tight figure-tight-${escapeHtml(image.tight)}` : "";
  return `<figure class="learning-figure${largeClass}${tightClass}">
    <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy">
    <figcaption>${escapeHtml(image.caption)}</figcaption>
  </figure>`;
}

function renderPoint(point, partIndex) {
  const done = mastered.has(point.code);
  const figures = point.images ? `<div class="figure-gallery">${point.images.map(renderFigure).join("")}</div>` : (point.image ? renderFigure(point.image) : "");
  const detailBlock = point.detail ? `<aside class="point-detail"><span class="detail-mark">MORE TO EXPLORE</span><p>${escapeHtml(point.detail)}</p></aside>` : "";
  return `<article class="syllabus-point ${point.level === "AHL" ? "point-ahl" : "point-core"}" id="${point.code.toLowerCase().replaceAll(".", "-")}" data-point="${point.code}">
    <div class="point-heading">
      <div>
        <div class="point-meta"><span class="syllabus-code">${escapeHtml(point.code)}</span><span class="level-tag">${escapeHtml(point.level)}</span></div>
        <h3>${escapeHtml(point.title)}</h3>
      </div>
      <button class="master-button ${done ? "is-mastered" : ""}" type="button" data-action="master" data-code="${escapeHtml(point.code)}" aria-pressed="${done}">${done ? "Mastered ✓" : "Mark mastered"}</button>
    </div>
    <p class="point-text">${escapeHtml(point.text)}</p>
    ${figures}
    ${detailBlock}
    <div class="ib-focus"><span class="focus-mark" aria-hidden="true">IB</span><p><strong>IB focus</strong> ${escapeHtml(point.focus)}</p></div>
    <div class="quiz-block">
      <div class="quiz-heading"><span class="quiz-icon" aria-hidden="true">?</span><h4>Check your understanding</h4><span class="quiz-count">${point.questions.length} questions</span></div>
      ${point.questions.map((question, index) => renderQuestion(point, question, index)).join("")}
    </div>
  </article>`;
}

function renderObjectives(part) {
  return `<section class="objectives-panel" aria-labelledby="${part.id}-objectives-title">
    <div class="objectives-title"><p class="section-kicker">YOUR LEARNING MAP</p><h3 id="${part.id}-objectives-title">Learning objectives</h3></div>
    <div class="objective-item"><span class="objective-label">What</span><p>${escapeHtml(part.objectives.what)}</p></div>
    <div class="objective-item"><span class="objective-label">Why</span><p>${escapeHtml(part.objectives.why)}</p></div>
    <div class="objective-item"><span class="objective-label">How</span><p>${escapeHtml(part.objectives.how)}</p></div>
  </section>`;
}

function renderReveal(kind, title, prompt, answer, id) {
  return `<section class="activity-card ${kind}" aria-labelledby="${id}-title">
    <div class="activity-icon" aria-hidden="true">${kind === "starter-card" ? "01" : "↗"}</div>
    <div class="activity-copy"><p class="section-kicker">${kind === "starter-card" ? "STARTER · THINK FIRST" : "PLENARY · RETRIEVE & CONNECT"}</p>
      <h3 id="${id}-title">${escapeHtml(title)}</h3><p>${escapeHtml(prompt)}</p>
      <button class="text-button" type="button" data-action="reveal" aria-expanded="false" aria-controls="${id}-answer">${kind === "starter-card" ? "Reveal a model response" : "Reveal a model answer"} <span aria-hidden="true">＋</span></button>
      <p class="model-answer" id="${id}-answer" hidden>${escapeHtml(answer)}</p>
    </div>
  </section>`;
}

function renderVideo(video) {
  return `<section class="video-card" aria-label="${escapeHtml(video.title)} video">
    <div class="video-card-head"><span class="video-dot"></span><p class="section-kicker">WATCH &amp; CONNECT</p></div>
    <h3>${escapeHtml(video.title)}</h3>
    <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0" title="${escapeHtml(video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
    <p class="video-caption">${escapeHtml(video.caption)}</p>
  </section>`;
}

function renderPart(part, partIndex) {
  const isFirst = partIndex === 0;
  const isLast = partIndex === parts.length - 1;
  const points = part.points.map((point) => renderPoint(point, partIndex)).join("");
  const videos = part.videos.map(renderVideo).join("");
  const pointMap = `<nav class="point-map" aria-label="${escapeHtml(part.short)} syllabus point navigation"><span>Jump to point</span><div>${part.points.map((point) => `<a href="#${point.code.toLowerCase().replaceAll(".", "-")}">${escapeHtml(point.code)}</a>`).join("")}</div></nav>`;
  const terms = isFirst ? `<section class="terms-section" id="key-terms" aria-labelledby="terms-title">
    <div class="terms-head"><div><p class="section-kicker">ONE BANK · BOTH PARTS</p><h3 id="terms-title">12 key terms <span lang="zh-Hant">核心詞彙</span></h3></div><p>Tap a term to reveal a short definition.</p></div>
    <div class="terms-grid">${keyTerms.map(renderTerm).join("")}</div>
  </section>` : "";

  return `<section class="part-section${isLast ? " part-section-final" : ""}" id="${part.id}" aria-labelledby="${part.id}-title">
    <div class="part-intro">
      <div class="part-number" aria-hidden="true">0${partIndex + 1}</div>
      <div><p class="section-kicker">${escapeHtml(part.range)}</p><h2 id="${part.id}-title">${escapeHtml(part.short)} <span>${escapeHtml(part.title)}</span></h2></div>
    </div>
    ${pointMap}
    ${renderObjectives(part)}
    ${terms}
    ${renderReveal("starter-card", "Starter", part.starter.prompt, part.starter.answer, `${part.id}-starter`)}
    <div class="points-layout">
      <div class="point-list" aria-label="${escapeHtml(part.short)} syllabus points">${points}</div>
      <aside class="learning-rail" aria-label="Video and study support">
        <div class="rail-label"><span class="rail-line"></span><p>ON THIS BENCH</p></div>
        ${videos}
        <section class="rail-note"><p class="section-kicker">EXAM HABIT</p><h3>Say what changes.</h3><p>Name the structure or variable, then link it to enzyme activity or reaction rate.</p></section>
        <a class="rail-top-link" href="#${part.id}-title">Back to ${escapeHtml(part.short)} top ↑</a>
      </aside>
    </div>
    ${renderReveal("plenary-card", "Plenary", part.plenary.prompt, part.plenary.answer, `${part.id}-plenary`)}
    ${isLast ? `<div class="creator-credit"><img src="/assets/ms-joyce-ho-giraffe.gif" width="50" height="50" alt="" aria-hidden="true"><strong>Created by Ms. Joyce Ho</strong></div>` : ""}
  </section>`;
}

blog.innerHTML = parts.map(renderPart).join("");

function saveMastered() {
  const data = {};
  mastered.forEach((code) => { data[code] = true; });
  localStorage.setItem(completeStore, JSON.stringify(data));
}
function updateProgress() {
  const label = document.querySelector("#progress-label");
  label.textContent = `${mastered.size} / ${allPoints.length} mastered`;
  const score = Object.entries(selectedAnswers).reduce((sum, [id, choice]) => {
    const [code, questionNumber] = id.split("-");
    const point = allPoints.find((item) => item.code === code);
    if (!point) return sum;
    const question = point.questions[Number(questionNumber) - 1];
    return sum + (question && choice === question.correct ? 1 : 0);
  }, 0);
  document.querySelector("#score-label").textContent = `${score} / ${questionTotal} correct`;
}

blog.addEventListener("click", (event) => {
  const answerButton = event.target.closest('[data-action="answer"]');
  if (answerButton) {
    const questionId = answerButton.dataset.question;
    const option = Number(answerButton.dataset.option);
    const [code, number] = questionId.split("-");
    const point = allPoints.find((item) => item.code === code);
    const question = point?.questions[Number(number) - 1];
    if (!question) return;
    selectedAnswers[questionId] = option;
    localStorage.setItem(answersStore, JSON.stringify(selectedAnswers));
    const card = answerButton.closest(".question-card");
    card.querySelectorAll(".answer-option").forEach((button) => {
      const index = Number(button.dataset.option);
      const selected = index === option;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-correct", selected && index === question.correct);
      button.classList.toggle("is-incorrect", selected && index !== question.correct);
    });
    const feedback = card.querySelector(".answer-feedback");
    feedback.className = `answer-feedback ${option === question.correct ? "feedback-correct" : "feedback-incorrect"}`;
    feedback.innerHTML = option === question.correct
      ? `<span class="feedback-title">Correct.</span> ${escapeHtml(question.explain)}`
      : `<span class="feedback-title">Not quite.</span> The best answer is <strong>${String.fromCharCode(65 + question.correct)}.</strong> ${escapeHtml(question.explain)}`;
    updateProgress();
    return;
  }

  const masterButton = event.target.closest('[data-action="master"]');
  if (masterButton) {
    const code = masterButton.dataset.code;
    if (mastered.has(code)) mastered.delete(code); else mastered.add(code);
    saveMastered();
    masterButton.classList.toggle("is-mastered", mastered.has(code));
    masterButton.setAttribute("aria-pressed", String(mastered.has(code)));
    masterButton.textContent = mastered.has(code) ? "Mastered ✓" : "Mark mastered";
    updateProgress();
    return;
  }

  const termButton = event.target.closest('[data-action="term"]');
  if (termButton) {
    const expanded = termButton.getAttribute("aria-expanded") === "true";
    termButton.setAttribute("aria-expanded", String(!expanded));
    termButton.querySelector(".term-definition").hidden = expanded;
    termButton.querySelector(".term-plus").textContent = expanded ? "+" : "−";
    return;
  }

  const revealButton = event.target.closest('[data-action="reveal"]');
  if (revealButton) {
    const expanded = revealButton.getAttribute("aria-expanded") === "true";
    revealButton.setAttribute("aria-expanded", String(!expanded));
    document.getElementById(revealButton.getAttribute("aria-controls")).hidden = expanded;
    revealButton.querySelector("span").textContent = expanded ? "＋" : "−";
  }
});

updateProgress();
