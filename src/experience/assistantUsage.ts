export const SESSION_QUESTION_LIMIT = 12;
const STORAGE_KEY = 'raghad-nova-question-count';

export const readQuestionCount = (): number => {
  try {
    const value = Number(window.sessionStorage.getItem(STORAGE_KEY) ?? 0);
    return Number.isFinite(value) ? Math.min(SESSION_QUESTION_LIMIT, Math.max(0, value)) : 0;
  } catch { return 0; }
};

export const canAskQuestion = (count: number) => count < SESSION_QUESTION_LIMIT;

export const recordQuestion = (): number => {
  const next = Math.min(SESSION_QUESTION_LIMIT, readQuestionCount() + 1);
  try { window.sessionStorage.setItem(STORAGE_KEY, String(next)); } catch { /* Session storage may be disabled. */ }
  return next;
};
