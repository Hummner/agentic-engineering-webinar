"use strict";

const Minigames = (() => {
  let cleanup = null;

  function stop() {
    if (!cleanup) return;
    const currentCleanup = cleanup;
    cleanup = null;
    currentCleanup();
  }

  function start(options) {
    stop();

    const { data } = options;
    if (!data || data.type !== "speedclick") return;

    const state = {
      closed: false,
      finished: false,
      hud: null
    };

    cleanup = () => {
      state.closed = true;
      if (state.hud) state.hud.stop();
    };

    if (data.variant === "order") {
      startOrder(options, state);
    } else {
      startRapid(options, state);
    }
  }

  function startOrder(options, state) {
    const { data, body, noTimeLimit, onSolved, onFailed, onRetry } = options;
    const values = Array.from({ length: data.targetCount }, (_, index) => index + 1);
    const shuffled = shuffle(values);
    let expected = 1;

    const retry = createRetryButton(onRetry);
    const hud = createHud(body, data, noTimeLimit, () => fail("Die Zeit ist abgelaufen."));
    state.hud = hud;

    const grid = document.createElement("div");
    grid.className = "minigame-grid minigame-grid--order";

    const buttons = shuffled.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "rocket-button";
      button.dataset.value = String(value);
      button.setAttribute("aria-label", `Rakete ${value}`);

      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "🚀";

      const number = document.createElement("span");
      number.textContent = String(value);

      button.append(icon, number);
      button.addEventListener("click", () => {
        if (state.finished || state.closed) return;

        if (value !== expected) {
          fail(`Blindgänger! ${data.hint}`);
          return;
        }

        button.classList.add("is-hit");
        button.disabled = true;
        expected += 1;

        if (expected > data.targetCount) {
          succeed();
          return;
        }

        const nextButton = buttons.find(
          (candidate) => Number(candidate.dataset.value) === expected
        );
        if (nextButton) nextButton.focus();
      });

      grid.appendChild(button);
      return button;
    });

    body.appendChild(grid);

    function succeed() {
      if (state.finished || state.closed) return;
      state.finished = true;
      hud.stop();
      disableAll();
      onSolved();
    }

    function fail(message) {
      if (state.finished || state.closed) return;
      state.finished = true;
      hud.stop();
      disableAll();
      onFailed(message);
      body.appendChild(retry);
      retry.hidden = false;
      retry.focus();
    }

    function disableAll() {
      buttons.forEach((button) => {
        button.disabled = true;
      });
    }
  }

  function startRapid(options, state) {
    const { data, body, noTimeLimit, onSolved, onFailed, onRetry } = options;
    const values = Array.from({ length: data.targetCount }, (_, index) => index + 1);
    const shuffled = shuffle(values);
    let hitCount = 0;

    const retry = createRetryButton(onRetry);
    const hud = createHud(body, data, noTimeLimit, () => fail("Die Zeit ist abgelaufen."));
    state.hud = hud;

    const area = document.createElement("div");
    area.className = "minigame-spark-area";
    const positions = createSparkPositions(data.targetCount);

    const buttons = shuffled.map((value, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "spark-button spark-button--floating";
      button.setAttribute("aria-label", `Funke ${value}`);
      button.textContent = "✦";
      button.style.left = `${positions[index].left}%`;
      button.style.top = `${positions[index].top}%`;

      button.addEventListener("click", () => {
        if (state.finished || state.closed || button.disabled) return;

        button.classList.add("is-hit");
        button.disabled = true;
        hitCount += 1;

        if (hitCount >= data.targetCount) {
          succeed();
          return;
        }

        const nextButton = buttons.find((candidate) => !candidate.disabled);
        if (nextButton) nextButton.focus();
      });

      area.appendChild(button);
      return button;
    });

    body.appendChild(area);

    function succeed() {
      if (state.finished || state.closed) return;
      state.finished = true;
      hud.stop();
      disableAll();
      onSolved();
    }

    function fail(message) {
      if (state.finished || state.closed) return;
      state.finished = true;
      hud.stop();
      disableAll();
      onFailed(message);
      body.appendChild(retry);
      retry.hidden = false;
      retry.focus();
    }

    function disableAll() {
      buttons.forEach((button) => {
        button.disabled = true;
      });
    }
  }

  function createHud(body, data, noTimeLimit, onExpire) {
    const hud = document.createElement("div");
    hud.className = "minigame-hud";

    if (noTimeLimit) {
      const note = document.createElement("p");
      note.className = "minigame-timer-text";
      note.textContent = "Ohne Zeitlimit";
      hud.appendChild(note);
      body.appendChild(hud);
      return { stop: () => {} };
    }

    const limit = data.timeLimitMs || 10000;

    const bar = document.createElement("div");
    bar.className = "minigame-timer";
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-label", "Verbleibende Zeit");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    bar.setAttribute("aria-valuenow", "100");

    const fill = document.createElement("span");
    fill.className = "minigame-timer__fill";
    bar.appendChild(fill);

    const text = document.createElement("p");
    text.className = "minigame-timer-text";
    text.setAttribute("aria-hidden", "true");
    text.textContent = `${Math.ceil(limit / 1000)} s`;

    hud.append(bar, text);
    body.appendChild(hud);

    const startedAt = performance.now();
    let timerId = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, limit - elapsed);
      const ratio = remaining / limit;

      fill.style.width = `${ratio * 100}%`;
      bar.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
      text.textContent = `${Math.ceil(remaining / 1000)} s`;

      if (remaining <= 0) {
        window.clearInterval(timerId);
        timerId = null;
        onExpire();
      }
    }, 100);

    return {
      stop: () => {
        if (timerId) {
          window.clearInterval(timerId);
          timerId = null;
        }
      }
    };
  }

  function createRetryButton(onRetry) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "primary-button minigame-retry";
    button.textContent = "Nochmal versuchen";
    button.hidden = true;
    button.addEventListener("click", onRetry);
    return button;
  }

  function createSparkPositions(count) {
    const columns = 3;
    const rows = 3;
    const slots = [];

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        slots.push({
          left: ((column + 0.5) / columns) * 100,
          top: ((row + 0.5) / rows) * 100
        });
      }
    }

    return shuffle(slots)
      .slice(0, count)
      .map((slot) => ({
        left: clamp(slot.left + (Math.random() * 8 - 4), 8, 92),
        top: clamp(slot.top + (Math.random() * 10 - 5), 12, 88)
      }));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  return {
    start,
    stop
  };
})();
