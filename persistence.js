// Keep the saved-plan list in this browser between visits.
(function () {
  const storageKey = "honeymoon-travel:saved-plans:v1";
  const allowedDurations = ["3", "5", "10"];

  function isValidPlan(plan) {
    return plan && Number.isInteger(plan.id) && plan.id > 0 &&
      typeof plan.title === "string" && plan.title.trim().length >= 2 &&
      plan.title.length <= 60 && allowedDurations.includes(String(plan.duration)) &&
      typeof plan.qna === "boolean" &&
      (!plan.qna || ["1", "2", "3"].includes(String(plan.qnaCount)));
  }

  function loadSavedPlans() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Invalid saved plan list");

      const validPlans = parsed.filter(isValidPlan);
      savedPlans.splice(0, savedPlans.length, ...validPlans);
      nextPlanId = validPlans.reduce((highest, plan) => Math.max(highest, plan.id), 0) + 1;
      renderSavedPlans();
    } catch (error) {
      savedListMessage.textContent = "저장한 계획을 불러오지 못했습니다. 새 계획을 다시 저장해 주세요.";
    }
  }

  function persistSavedPlans() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedPlans));
    } catch (error) {
      savedListMessage.textContent = "브라우저 저장에 실패했습니다. 저장 공간을 확인한 뒤 다시 시도해 주세요.";
    }
  }

  // The original handlers run first; persist their updated list immediately afterward.
  document.querySelector("#save-plan-button").addEventListener("click", function () {
    window.setTimeout(persistSavedPlans, 0);
  });
  document.querySelector("#delete-plan-confirm").addEventListener("click", function () {
    window.setTimeout(persistSavedPlans, 0);
  });

  loadSavedPlans();
})();
