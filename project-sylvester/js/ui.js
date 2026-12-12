"use strict";

(() => {
  const elements = {
    startScreen: document.getElementById("start-screen"),
    gameScreen: document.getElementById("game-screen"),
    startButton: document.getElementById("start-button"),
    startResetButton: document.getElementById("start-reset-button"),
    battery: document.getElementById("battery"),
    batteryHint: document.getElementById("battery-hint"),
    demoBadge: document.getElementById("demo-badge"),
    resetButton: document.getElementById("reset-button"),
    storageNotice: document.getElementById("storage-notice"),
    questionDialog: document.getElementById("question-dialog"),
    questionForm: document.getElementById("question-form"),
    questionStageLabel: document.getElementById("question-stage-label"),
    questionTitle: document.getElementById("question-title"),
    questionOptions: document.getElementById("question-options"),
    questionFeedback: document.getElementById("question-feedback"),
    closeQuestion: document.getElementById("close-question"),
    completionDialog: document.getElementById("completion-dialog"),
    completionReset: document.getElementById("completion-reset"),
    completionClose: document.getElementById("completion-close"),
    resetDialog: document.getElementById("reset-dialog"),
    resetCancel: document.getElementById("reset-cancel"),
    resetConfirm: document.getElementById("reset-confirm"),
    toast: document.getElementById("toast")
  };

  let activeQuestion = null;
  let toastTimer = null;
  let completionTimer = null;

  function init() {
    elements.demoBadge.hidden = CONFIG.COUNTDOWN_ENABLED;
    updateStorageNotice();

    elements.startButton.addEventListener("click", showGame);
    elements.startResetButton.addEventListener("click", openResetDialog);
    elements.resetButton.addEventListener("click", openResetDialog);
    elements.closeQuestion.addEventListener("click", () => elements.questionDialog.close());
    elements.questionDialog.addEventListener("close", () => {
      activeQuestion = null;
      elements.questionFeedback.hidden = true;
      elements.questionFeedback.textContent = "";
    });
    elements.questionForm.addEventListener("submit", handleAnswerSubmit);
    elements.questionForm.addEventListener("change", () => {
      elements.questionOptions.querySelectorAll(".option--wrong").forEach((option) => {
        option.classList.remove("option--wrong");
      });
      elements.questionFeedback.hidden = true;
      elements.questionFeedback.textContent = "";
    });
    elements.resetCancel.addEventListener("click", () => elements.resetDialog.close());
    elements.resetConfirm.addEventListener("click", confirmReset);
    elements.completionClose.addEventListener("click", () => elements.completionDialog.close());
    elements.completionReset.addEventListener("click", () => {
      elements.completionDialog.close();
      performReset();
    });

    updateStartScreen();
    renderBattery();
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
    if (currentStage) {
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

    updateBatteryHint();
  }

  function getStateIcon(state) {
    if (state === "ignited") return "✓";
    if (state === "ready") return "✦";
    return "🔒";
  }

  function updateBatteryHint() {
    const currentStage = Game.getCurrentStage();

    if (Game.isComplete()) {
      elements.batteryHint.textContent = "Alle 12 Stufen sind gezündet. Die Batterie ist komplett.";
      return;
    }

    if (currentStage === 1) {
      elements.batteryHint.textContent = "Zünde die unterste Lunte, um zu beginnen.";
      return;
    }

    const data = Game.getStage(currentStage);
    elements.batteryHint.textContent = `Weiter mit Stufe ${currentStage}: ${data.fuseLabel}.`;
  }

  function openQuestion(stage) {
    const data = Game.getStage(stage);
    const shuffledOptions = shuffle(
      data.options.map((text, index) => ({
        text,
        correct: index === data.correctIndex
      }))
    );

    activeQuestion = {
      stage,
      data,
      options: shuffledOptions
    };

    elements.questionStageLabel.textContent = `Stufe ${stage} · ${data.fuseLabel}`;
    elements.questionTitle.textContent = data.question;
    elements.questionOptions.innerHTML = "";
    elements.questionFeedback.hidden = true;
    elements.questionFeedback.textContent = "";
    elements.questionFeedback.className = "feedback";

    shuffledOptions.forEach((option, index) => {
      const optionLabel = document.createElement("label");
      optionLabel.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(index);

      const text = document.createElement("span");
      text.className = "option__text";
      text.textContent = option.text;

      optionLabel.append(input, text);
      elements.questionOptions.appendChild(optionLabel);
    });

    elements.questionDialog.showModal();
    const firstInput = elements.questionOptions.querySelector("input");
    if (firstInput) firstInput.focus();
  }

  function handleAnswerSubmit(event) {
    event.preventDefault();
    if (!activeQuestion) return;

    const selected = elements.questionForm.querySelector('input[name="answer"]:checked');
    if (!selected) {
      showFeedback("Bitte wähle eine Antwort.");
      return;
    }

    const stage = activeQuestion.stage;
    const data = activeQuestion.data;
    const chosen = activeQuestion.options[Number(selected.value)];

    if (!chosen.correct) {
      const selectedLabel = selected.closest(".option");
      if (selectedLabel) selectedLabel.classList.add("option--wrong");
      showFeedback(`Blindgänger! ${data.hint}`);
      return;
    }

    if (!Game.ignite(stage)) {
      showFeedback("Das hat gerade nicht funktioniert. Bitte versuche es noch einmal.");
      return;
    }

    updateStorageNotice();
    activeQuestion = null;
    elements.questionDialog.close();
    renderBattery();

    const nextStage = Game.getCurrentStage();
    animateSpark(stage, nextStage);
    showToast(data.reward);

    if (nextStage) {
      window.setTimeout(() => focusStage(nextStage), 0);
    }

    if (Game.isComplete()) {
      completionTimer = window.setTimeout(() => {
        const anotherDialogOpen =
          elements.questionDialog.open ||
          elements.resetDialog.open ||
          elements.completionDialog.open;

        if (!anotherDialogOpen) {
          elements.completionDialog.showModal();
        }
      }, CONFIG.TOAST_DURATION_MS);
    }
  }

  function showFeedback(message) {
    elements.questionFeedback.textContent = message;
    elements.questionFeedback.className = "feedback";
    elements.questionFeedback.hidden = false;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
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
    elements.resetDialog.close();
    performReset();
  }

  function updateStorageNotice() {
    elements.storageNotice.hidden = Storage.isPersistent();
  }

  function closeOpenDialogs() {
    [elements.questionDialog, elements.completionDialog, elements.resetDialog].forEach((dialog) => {
      if (dialog.open) dialog.close();
    });
  }

  function performReset() {
    window.clearTimeout(completionTimer);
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
