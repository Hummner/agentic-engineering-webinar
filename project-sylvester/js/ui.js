"use strict";

(() => {
  const elements = {
    startScreen: document.getElementById("start-screen"),
    gameScreen: document.getElementById("game-screen"),
    startButton: document.getElementById("start-button"),
    startResetButton: document.getElementById("start-reset-button"),
    battery: document.getElementById("battery"),
    batteryHint: document.getElementById("battery-hint"),
    batteryPreview: document.getElementById("battery-preview"),
    replayFinaleButton: document.getElementById("replay-finale-button"),
    demoBadge: document.getElementById("demo-badge"),
    soundToggle: document.getElementById("sound-toggle"),
    timeLimitToggle: document.getElementById("time-limit-toggle"),
    resetButton: document.getElementById("reset-button"),
    storageNotice: document.getElementById("storage-notice"),
    questionDialog: document.getElementById("question-dialog"),
    questionForm: document.getElementById("question-form"),
    questionStageLabel: document.getElementById("question-stage-label"),
    questionTitle: document.getElementById("question-title"),
    questionBody: document.getElementById("question-body"),
    questionFeedback: document.getElementById("question-feedback"),
    closeQuestion: document.getElementById("close-question"),
    submitAnswer: document.getElementById("submit-answer"),
    finaleDialog: document.getElementById("finale-dialog"),
    finaleCanvas: document.getElementById("finale-canvas"),
    finaleTitle: document.getElementById("finale-title"),
    finaleSubtitle: document.getElementById("finale-subtitle"),
    finaleStatus: document.getElementById("finale-status"),
    finaleSkip: document.getElementById("finale-skip"),
    finaleReplay: document.getElementById("finale-replay"),
    finaleReset: document.getElementById("finale-reset"),
    resetDialog: document.getElementById("reset-dialog"),
    resetCancel: document.getElementById("reset-cancel"),
    resetConfirm: document.getElementById("reset-confirm"),
    toast: document.getElementById("toast")
  };

  let activeQuestion = null;
  let toastTimer = null;
  let finaleTimer = null;
  let skipTimer = null;
  let finaleRunning = false;
  let finalePending = false;
  let lastLockedState = null;
  let settings = Storage.loadSettings();

  function init() {
    elements.demoBadge.hidden = CONFIG.COUNTDOWN_ENABLED;
    updateStorageNotice();
    applySettings();

    elements.startButton.addEventListener("click", showGame);
    elements.startResetButton.addEventListener("click", openResetDialog);
    elements.resetButton.addEventListener("click", openResetDialog);
    elements.soundToggle.addEventListener("click", toggleSound);
    elements.timeLimitToggle.addEventListener("click", toggleTimeLimit);
    elements.closeQuestion.addEventListener("click", closeQuestionDialog);
    elements.questionDialog.addEventListener("close", handleQuestionClosed);
    elements.questionForm.addEventListener("submit", handleAnswerSubmit);
    elements.questionForm.addEventListener("change", handleQuestionChange);
    elements.resetCancel.addEventListener("click", () => elements.resetDialog.close());
    elements.resetConfirm.addEventListener("click", confirmReset);
    elements.resetDialog.addEventListener("close", () => {
      if (!finalePending) return;
      finalePending = false;
      openFinale();
    });
    elements.replayFinaleButton.addEventListener("click", openFinale);
    elements.finaleSkip.addEventListener("click", skipFinale);
    elements.finaleReplay.addEventListener("click", replayFinale);
    elements.finaleReset.addEventListener("click", () => {
      elements.finaleDialog.close();
      performReset();
    });
    elements.finaleDialog.addEventListener("cancel", (event) => {
      if (finaleRunning) {
        event.preventDefault();
        skipFinale();
      }
    });

    document.addEventListener("pointerdown", () => Sound.unlock(), { once: true });
    document.addEventListener("keydown", () => Sound.unlock(), { once: true });

    updateStartScreen();
    renderBattery();
    lastLockedState = DateGate.isLocked();
    window.setInterval(refreshDateGate, CONFIG.DATE_GATE_CHECK_MS);
    document.addEventListener("visibilitychange", refreshDateGate);
  }

  function refreshDateGate() {
    if (document.hidden) return;
    const locked = DateGate.isLocked();
    if (locked === lastLockedState) return;
    lastLockedState = locked;
    renderBattery();
  }

  function applySettings() {
    elements.soundToggle.textContent = settings.sound ? "Ton an" : "Ton aus";
    elements.soundToggle.setAttribute("aria-pressed", String(settings.sound));
    elements.timeLimitToggle.setAttribute("aria-pressed", String(settings.noTimeLimit));
    Sound.setEnabled(settings.sound);
  }

  function toggleSound() {
    settings.sound = !settings.sound;
    Storage.saveSettings(settings);
    applySettings();
    updateStorageNotice();
    if (settings.sound) Sound.play("correct");
  }

  function toggleTimeLimit() {
    settings.noTimeLimit = !settings.noTimeLimit;
    Storage.saveSettings(settings);
    applySettings();
    updateStorageNotice();
  }

  function updateStartScreen() {
    const hasProgress = Game.hasProgress();
    elements.startButton.textContent = hasProgress ? "Weiterspielen" : "Los geht's";
    elements.startResetButton.hidden = !hasProgress;
  }

  function showGame() {
    elements.startScreen.hidden = true;
    elements.gameScreen.hidden = false;
    renderBattery();

    const currentStage = Game.getCurrentStage();
    if (currentStage && !DateGate.isLocked() && !Game.isComplete()) {
      focusStage(currentStage);
    } else {
      elements.batteryHint.focus();
    }
  }

  function focusStage(stage) {
    const button = elements.battery.querySelector(`[data-stage="${stage}"]`);
    if (button) button.focus();
  }

  function renderBattery() {
    elements.battery.innerHTML = "";

    for (let stage = 1; stage <= CONFIG.TOTAL_STAGES; stage += 1) {
      const data = Game.getStage(stage);
      const state = Game.getStageState(stage);

      const item = document.createElement("div");
      item.className = "stage-item";
      item.setAttribute("role", "listitem");

      const button = document.createElement("button");
      button.type = "button";
      button.className = `stage stage--${state}`;
      button.dataset.stage = String(stage);
      button.disabled = state !== "ready";
      if (stage === CONFIG.TOTAL_STAGES) button.classList.add("stage--finale");

      const stateLabel = state === "ready" ? "bereit" : state === "ignited" ? "gezündet" : "verriegelt";
      button.setAttribute("aria-label", `Stufe ${stage}, ${data.fuseLabel}, ${stateLabel}`);

      const number = document.createElement("span");
      number.className = "stage__number";
      number.setAttribute("aria-hidden", "true");
      number.textContent = String(stage);

      const label = document.createElement("span");
      label.className = "stage__label";
      label.textContent = data.fuseLabel;

      const stateIcon = document.createElement("span");
      stateIcon.className = "stage__state";
      stateIcon.setAttribute("aria-hidden", "true");
      stateIcon.textContent = getStateIcon(state);

      button.append(number, label, stateIcon);

      if (state === "ready") {
        button.addEventListener("click", () => openQuestion(stage));
      }

      item.appendChild(button);
      elements.battery.appendChild(item);
    }

    updateReplayButton();
    updateBatteryHint();
    updateBatteryPreview();
    lastLockedState = DateGate.isLocked();
  }

  function updateBatteryPreview() {
    if (!elements.batteryPreview) return;

    const spans = [...elements.batteryPreview.children];
    const currentStage = Game.getCurrentStage();
    const ignitedCount = Game.isComplete()
      ? CONFIG.TOTAL_STAGES
      : Math.max(0, (currentStage || 1) - 1);
    const locked = DateGate.isLocked();

    spans.forEach((span, index) => {
      const stage = index + 1;
      span.classList.toggle("is-ignited", stage <= ignitedCount);
      span.classList.toggle(
        "is-current",
        !locked && !Game.isComplete() && stage === currentStage
      );
    });
  }

  function getStateIcon(state) {
    if (state === "ignited") return "✓";
    if (state === "ready") return "✦";
    return "🔒";
  }

  function updateReplayButton() {
    elements.replayFinaleButton.hidden = !Game.isComplete();
  }

  function updateBatteryHint() {
    elements.batteryHint.classList.toggle("battery-hint--locked", DateGate.isLocked());

    if (Game.isComplete()) {
      elements.batteryHint.textContent = DateGate.isLocked()
        ? "Alle 12 Stufen sind gezündet. Du kannst das Finale erneut ansehen."
        : "Alle 12 Stufen sind gezündet. Die Batterie ist komplett.";
      return;
    }

    if (DateGate.isLocked()) {
      elements.batteryHint.textContent = DateGate.getLockedMessage();
      return;
    }

    const currentStage = Game.getCurrentStage();
    if (currentStage === 1) {
      elements.batteryHint.textContent = "Zünde die unterste Lunte, um zu beginnen.";
      return;
    }

    const data = Game.getStage(currentStage);
    elements.batteryHint.textContent = `Weiter mit Stufe ${currentStage}: ${data.fuseLabel}.`;
  }

  function openQuestion(stage) {
    const data = Game.getStage(stage);

    activeQuestion = {
      stage,
      data,
      options: null
    };

    elements.questionStageLabel.textContent = `Stufe ${stage} · ${data.fuseLabel}`;
    elements.questionTitle.textContent = data.question || data.prompt || "";
    elements.questionBody.innerHTML = "";
    elements.questionFeedback.hidden = true;
    elements.questionFeedback.textContent = "";
    elements.questionFeedback.className = "feedback";
    elements.submitAnswer.hidden = false;
    elements.submitAnswer.textContent = "Antwort prüfen";

    if (data.type === "mc") {
      renderMcOptions(data);
    } else if (data.type === "text") {
      renderTextInput();
    } else if (data.type === "speedclick") {
      elements.submitAnswer.hidden = true;
    }

    Sound.play("open");
    elements.questionDialog.showModal();

    if (data.type === "speedclick") {
      startMinigame(stage, data);
    }

    const focusTarget = elements.questionBody.querySelector("input, button");
    if (focusTarget) focusTarget.focus();
  }

  function renderMcOptions(data) {
    const shuffled = shuffle(
      data.options.map((text, index) => ({
        text,
        correct: index === data.correctIndex
      }))
    );

    activeQuestion.options = shuffled;

    const fieldset = document.createElement("fieldset");
    fieldset.className = "options";

    const legend = document.createElement("legend");
    legend.className = "sr-only";
    legend.textContent = "Antwortmöglichkeiten";

    const list = document.createElement("div");
    list.className = "options-list";

    shuffled.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(index);

      const text = document.createElement("span");
      text.className = "option__text";
      text.textContent = option.text;

      label.append(input, text);
      list.appendChild(label);
    });

    fieldset.append(legend, list);
    elements.questionBody.appendChild(fieldset);
  }

  function renderTextInput() {
    const wrapper = document.createElement("div");
    wrapper.className = "text-answer";

    const label = document.createElement("label");
    label.htmlFor = "text-answer";
    label.textContent = "Deine Antwort";

    const input = document.createElement("input");
    input.id = "text-answer";
    input.name = "text-answer";
    input.type = "text";
    input.className = "text-input";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.addEventListener("input", () => {
      elements.questionFeedback.hidden = true;
      elements.questionFeedback.textContent = "";
    });

    const note = document.createElement("p");
    note.className = "text-answer__note";
    note.textContent = "Groß-/Kleinschreibung und Leerzeichen sind egal.";

    wrapper.append(label, input, note);
    elements.questionBody.appendChild(wrapper);
  }

  function handleAnswerSubmit(event) {
    event.preventDefault();
    if (!activeQuestion) return;

    const { stage, data } = activeQuestion;

    if (data.type === "mc") {
      checkMcAnswer(stage, data);
    } else if (data.type === "text") {
      checkTextAnswer(stage, data);
    }
  }

  function checkMcAnswer(stage, data) {
    const selected = elements.questionBody.querySelector('input[name="answer"]:checked');
    if (!selected) {
      showFeedback("Bitte wähle eine Antwort.");
      return;
    }

    const chosen = activeQuestion.options[Number(selected.value)];
    if (!chosen.correct) {
      const selectedLabel = selected.closest(".option");
      if (selectedLabel) selectedLabel.classList.add("option--wrong");
      failStage(`Blindgänger! ${data.hint}`);
      return;
    }

    completeStage(stage, data);
  }

  function checkTextAnswer(stage, data) {
    const input = elements.questionBody.querySelector("#text-answer");
    const value = input ? input.value : "";

    if (!value.trim()) {
      showFeedback("Bitte gib eine Antwort ein.");
      return;
    }

    const normalized = normalizeAnswer(value);
    const accepted = (data.answers || []).some((answer) => normalizeAnswer(answer) === normalized);

    if (!accepted) {
      failStage(`Blindgänger! ${data.hint}`);
      return;
    }

    completeStage(stage, data);
  }

  function normalizeAnswer(value) {
    return String(value)
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function startMinigame(stage, data) {
    elements.questionBody.innerHTML = "";
    elements.questionFeedback.hidden = true;
    elements.questionFeedback.textContent = "";

    Minigames.start({
      stage,
      data,
      body: elements.questionBody,
      noTimeLimit: settings.noTimeLimit,
      onSolved: () => completeStage(stage, data),
      onFailed: (message) => failStage(message),
      onRetry: () => startMinigame(stage, data)
    });

    const firstButton = elements.questionBody.querySelector("button");
    if (firstButton) firstButton.focus();
  }

  function failStage(message) {
    Sound.play("wrong");
    showFeedback(message);
  }

  function showFeedback(message) {
    elements.questionFeedback.textContent = message;
    elements.questionFeedback.className = "feedback";
    elements.questionFeedback.hidden = false;
  }

  function handleQuestionChange() {
    elements.questionBody.querySelectorAll(".option--wrong").forEach((option) => {
      option.classList.remove("option--wrong");
    });
    elements.questionFeedback.hidden = true;
    elements.questionFeedback.textContent = "";
  }

  function handleQuestionClosed() {
    activeQuestion = null;
    Minigames.stop();
    elements.questionFeedback.hidden = true;
    elements.questionFeedback.textContent = "";

    if (finalePending && !elements.resetDialog.open) {
      finalePending = false;
      openFinale();
    }
  }

  function closeQuestionDialog() {
    if (elements.questionDialog.open) elements.questionDialog.close();
  }

  function completeStage(stage, data) {
    if (!Game.ignite(stage)) {
      showFeedback("Das hat gerade nicht funktioniert. Bitte versuche es noch einmal.");
      return;
    }

    updateStorageNotice();
    Sound.play("correct");

    activeQuestion = null;
    Minigames.stop();
    if (elements.questionDialog.open) elements.questionDialog.close();
    renderBattery();

    const nextStage = Game.getCurrentStage();
    animateSpark(stage, nextStage);
    showToast(data.reward);

    if (Game.isComplete()) {
      finaleTimer = window.setTimeout(openFinale, CONFIG.FINALE_DELAY_MS);
    } else if (nextStage) {
      window.setTimeout(() => focusStage(nextStage), 0);
    }
  }

  function openFinale() {
    window.clearTimeout(finaleTimer);
    if (finaleRunning) return;
    if (elements.resetDialog.open || elements.questionDialog.open) {
      finalePending = true;
      return;
    }

    if (!elements.finaleDialog.open) {
      elements.finaleDialog.showModal();
    }

    finaleRunning = true;
    elements.finaleSkip.hidden = true;
    elements.finaleReplay.hidden = true;
    elements.finaleReset.hidden = true;
    elements.finaleTitle.textContent = "Frohes Neues Jahr!";
    elements.finaleSubtitle.textContent = "Die Batterie ist komplett. Zwölf Lunten, ein Feuerwerk.";
    elements.finaleStatus.textContent = "Feuerwerk läuft.";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.clearTimeout(skipTimer);
    skipTimer = window.setTimeout(
      () => {
        if (finaleRunning) elements.finaleSkip.hidden = false;
      },
      reducedMotion ? 0 : CONFIG.FINALE_SKIP_DELAY_MS
    );

    Sound.play("boom");
    Fireworks.start(elements.finaleCanvas, {
      reducedMotion,
      onBoom: () => Sound.play("boom"),
      onComplete: showFinaleResult
    });
  }

  function showFinaleResult() {
    finaleRunning = false;
    window.clearTimeout(skipTimer);
    Fireworks.stop();
    elements.finaleSkip.hidden = true;
    elements.finaleReplay.hidden = false;
    elements.finaleReset.hidden = false;
    elements.finaleStatus.textContent = "Feuerwerk beendet. Du kannst es erneut ansehen oder neu spielen.";
    elements.finaleReplay.focus();
  }

  function skipFinale() {
    if (!finaleRunning) return;
    showFinaleResult();
  }

  function replayFinale() {
    if (!Game.isComplete()) return;
    openFinale();
  }

  function animateSpark(fromStage, toStage) {
    if (!toStage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fromButton = elements.battery.querySelector(`[data-stage="${fromStage}"]`);
    const toButton = elements.battery.querySelector(`[data-stage="${toStage}"]`);
    if (!fromButton || !toButton) return;

    const batteryRect = elements.battery.getBoundingClientRect();
    const fromRect = fromButton.getBoundingClientRect();
    const toRect = toButton.getBoundingClientRect();

    const spark = document.createElement("span");
    spark.className = "spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = `${fromRect.left - batteryRect.left + fromRect.width / 2}px`;
    spark.style.top = `${fromRect.top - batteryRect.top + fromRect.height / 2}px`;
    elements.battery.appendChild(spark);

    window.requestAnimationFrame(() => {
      spark.style.left = `${toRect.left - batteryRect.left + toRect.width / 2}px`;
      spark.style.top = `${toRect.top - batteryRect.top + toRect.height / 2}px`;
    });

    window.setTimeout(() => spark.remove(), CONFIG.SPARK_DURATION_MS + 100);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.hidden = false;

    toastTimer = window.setTimeout(() => {
      elements.toast.hidden = true;
    }, CONFIG.TOAST_DURATION_MS);
  }

  function openResetDialog() {
    if (!elements.resetDialog.open) elements.resetDialog.showModal();
  }

  function confirmReset() {
    finalePending = false;
    elements.resetDialog.close();
    performReset();
  }

  function updateStorageNotice() {
    elements.storageNotice.hidden = Storage.isPersistent();
  }

  function closeOpenDialogs() {
    [elements.questionDialog, elements.finaleDialog, elements.resetDialog].forEach((dialog) => {
      if (dialog.open) dialog.close();
    });
  }

  function performReset() {
    window.clearTimeout(finaleTimer);
    window.clearTimeout(skipTimer);
    finaleRunning = false;
    finalePending = false;
    Fireworks.stop();
    Minigames.stop();
    closeOpenDialogs();
    Game.reset();
    updateStorageNotice();
    elements.startScreen.hidden = false;
    elements.gameScreen.hidden = true;
    updateStartScreen();
    renderBattery();
    showToast("Fortschritt zurückgesetzt.");
    elements.startButton.focus();
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
