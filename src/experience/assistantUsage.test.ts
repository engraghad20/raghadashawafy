import assert from 'node:assert/strict';
import { canAskQuestion, SESSION_QUESTION_LIMIT } from './assistantUsage';

assert.equal(SESSION_QUESTION_LIMIT, 12);
assert.equal(canAskQuestion(11), true);
assert.equal(canAskQuestion(12), false);
assert.equal(canAskQuestion(13), false);

console.log('NOVA session limit: 12 questions allowed; question 13 blocked.');
