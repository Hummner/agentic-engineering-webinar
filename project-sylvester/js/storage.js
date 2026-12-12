"use strict";

const Storage = (() => {
  let memoryProgress = null;
  let persistent = checkAvailability();

  function checkAvailability() {
    try {
      const testKey = "__sylvester_storage_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  function sanitize(raw) {
    const ignited = Array.isArray(raw && raw.ignitedStages) ? raw.ignitedStages : [];
    const uniqueSorted = [...new Set(ignited)]
      .filter((value) => Number.isInteger(value) && value >= 1 && value <= CONFIG.TOTAL_STAGES)
      .sort((a, b) => a - b);

    const sequential = [];
    for (let stage = 1; stage <= CONFIG.TOTAL_STAGES; stage += 1) {
      if (!uniqueSorted.includes(stage)) break;
      sequential.push(stage);
    }

    return {
      ignitedStages: sequential,
      completed: sequential.length === CONFIG.TOTAL_STAGES
    };
  }

  function loadProgress() {
    if (!persistent) {
      return memoryProgress ? sanitize(memoryProgress) : sanitize(null);
    }

    try {
      const raw = window.localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) return sanitize(null);
      return sanitize(JSON.parse(raw));
    } catch (error) {
      return sanitize(null);
    }
  }

  function saveProgress(progress) {
    const clean = sanitize(progress);
    memoryProgress = clean;

    if (!persistent) return;

    try {
      window.localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(clean));
    } catch (error) {
      persistent = false;
    }
  }

  function clearProgress() {
    memoryProgress = null;
    if (!persistent) return;

    try {
      window.localStorage.removeItem(CONFIG.STORAGE_KEY);
    } catch (error) {
      persistent = false;
    }
  }

  function isPersistent() {
    return persistent;
  }

  return {
    loadProgress,
    saveProgress,
    clearProgress,
    isPersistent
  };
})();
