import test from 'node:test';
import assert from 'node:assert/strict';
import { INTRO_ACTS_CONFIG } from './actsConfig';
import {
  BIO_TRANSITION_DURATION_MS,
  BIO_TRANSITION_EASING,
  HOVER_INTENT_DELAY_MS,
  INITIAL_BIO_BRIEF_STATE,
  isBioBriefOpen,
  reduceBioBriefState,
} from './bioBrief';

test('bio brief timing constants match editorial interaction spec', () => {
  assert.equal(HOVER_INTENT_DELAY_MS, 100);
  assert.equal(BIO_TRANSITION_DURATION_MS, 220);
  assert.equal(BIO_TRANSITION_EASING, 'cubic-bezier(0.16, 1, 0.3, 1)');
});

test('all 12 intro scenes define matching mono bio tags and brief copy', () => {
  assert.equal(INTRO_ACTS_CONFIG.length, 12);

  const expectedTags = [
    '01 · ONTOLOGY',
    '02 · OPERATORS',
    '03 · INTERACTION',
    '04 · ARCHITECTURE',
    '05 · PARALLELISM',
    '06 · GSC',
    '07 · MOVE UP',
    '08 · THYLAS τ',
    '09 · WAM ω',
    '10 · RYM γ',
    '11 · FRONTIER',
    '12 · CHORD AI',
  ];

  INTRO_ACTS_CONFIG.forEach((act, idx) => {
    assert.equal(act.bioTag, expectedTags[idx]);
    assert.ok(
      act.bioBrief.length >= 90 && act.bioBrief.length <= 220,
      `Act ${act.code} bioBrief should be concise editorial prose`
    );
  });
});

test('hover-intent opens cleanly and pointer leave closes without stickiness', () => {
  assert.equal(isBioBriefOpen(INITIAL_BIO_BRIEF_STATE), false);

  const hovered = reduceBioBriefState(INITIAL_BIO_BRIEF_STATE, {
    type: 'HOVER_INTENT_FIRED',
  });
  assert.equal(isBioBriefOpen(hovered), true);

  const left = reduceBioBriefState(hovered, { type: 'POINTER_LEAVE' });
  assert.equal(isBioBriefOpen(left), false);
});

test('keyboard focus-visible, touch tap-to-toggle, Escape dismiss, and act changes work cleanly', () => {
  const focused = reduceBioBriefState(INITIAL_BIO_BRIEF_STATE, {
    type: 'FOCUS_VISIBLE',
  });
  assert.equal(isBioBriefOpen(focused), true);

  const dismissed = reduceBioBriefState(focused, { type: 'DISMISS' });
  assert.equal(isBioBriefOpen(dismissed), false);

  const tappedOpen = reduceBioBriefState(INITIAL_BIO_BRIEF_STATE, {
    type: 'TOUCH_TAP',
  });
  assert.equal(isBioBriefOpen(tappedOpen), true);

  const tappedClosed = reduceBioBriefState(tappedOpen, { type: 'TOUCH_TAP' });
  assert.equal(isBioBriefOpen(tappedClosed), false);

  const resetOnScroll = reduceBioBriefState(tappedOpen, {
    type: 'ACT_CHANGED',
  });
  assert.equal(isBioBriefOpen(resetOnScroll), false);
});
