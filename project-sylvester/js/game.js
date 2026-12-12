"use strict";

const Game = (() => {
  let progress = Storage.loadProgress();

  function getProgress() {
    return {
      ignitedStages: [...progress.ignitedStages],
      completed: progress.completed
    };
  }

  function isIgnited(stage) {
    return progress.ignitedStages.includes(stage);
  }

  function isComplete() {
    return progress.completed;
  }

  function hasProgress() {
    return progress.ignitedStages.length > 0;
  }

  function getCurrentStage() {
    for (let stage = 1; stage <= CONFIG.TOTAL_STAGES; stage += 1) {
      if (!isIgnited(stage)) return stage;
    }
    return null;
  }

  function getStageState(stage) {
    if (isIgnited(stage)) return "ignited";
    if (stage === getCurrentStage()) return "ready";
    return "locked";
  }

  function getStage(stage) {
    return STAGES.find((entry) => entry.stage === stage);
  }

  function ignite(stage) {
    if (getStageState(stage) !== "ready") return false;

    progress.ignitedStages.push(stage);
    progress.ignitedStages.sort((a, b) => a - b);
    progress.completed = progress.ignitedStages.length === CONFIG.TOTAL_STAGES;
    Storage.saveProgress(progress);
    return true;
  }

  function reset() {
    progress = {
      ignitedStages: [],
      completed: false
    };
    Storage.clearProgress();
  }

  return {
    getProgress,
    isIgnited,
    isComplete,
    hasProgress,
    getCurrentStage,
    getStageState,
    getStage,
    ignite,
    reset
  };
})();
