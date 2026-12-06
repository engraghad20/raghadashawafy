import { describe, expect, it } from 'bun:test';
import { canAskQuestion, SESSION_QUESTION_LIMIT } from './assistantUsage';

describe('NOVA session question limit', () => {
  it('allows exactly 12 questions and blocks question 13', () => {
    expect(SESSION_QUESTION_LIMIT).toBe(12);
    expect(canAskQuestion(11)).toBe(true);
    expect(canAskQuestion(12)).toBe(false);
    expect(canAskQuestion(13)).toBe(false);
  });
});
