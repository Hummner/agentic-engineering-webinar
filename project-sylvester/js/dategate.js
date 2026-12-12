"use strict";

const DateGate = (() => {
  function isInWindow(date = new Date()) {
    const month = date.getMonth();
    const day = date.getDate();
    return (month === 11 && day === 31) || (month === 0 && day === 1);
  }

  function isPlayable() {
    return !CONFIG.COUNTDOWN_ENABLED || isInWindow();
  }

  function isLocked() {
    return !isPlayable();
  }

  function getLockedMessage() {
    return "Zu früh dran — das Sylvester-Feuerwerk startet erst am 31.12./1.1.!";
  }

  return {
    isInWindow,
    isPlayable,
    isLocked,
    getLockedMessage
  };
})();
