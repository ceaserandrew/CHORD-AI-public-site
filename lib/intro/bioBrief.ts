export const HOVER_INTENT_DELAY_MS = 100;
export const BIO_TRANSITION_DURATION_MS = 220;
export const BIO_TRANSITION_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

export interface BioBriefState {
  hoverOpen: boolean;
  focusOpen: boolean;
  touchPinned: boolean;
}

export type BioBriefAction =
  | { type: 'HOVER_INTENT_FIRED' }
  | { type: 'POINTER_LEAVE' }
  | { type: 'FOCUS_VISIBLE' }
  | { type: 'BLUR' }
  | { type: 'TOUCH_TAP' }
  | { type: 'DISMISS' }
  | { type: 'ACT_CHANGED' };

export const INITIAL_BIO_BRIEF_STATE: BioBriefState = {
  hoverOpen: false,
  focusOpen: false,
  touchPinned: false,
};

export function isBioBriefOpen(state: BioBriefState): boolean {
  return state.hoverOpen || state.focusOpen || state.touchPinned;
}

/**
 * Pure state machine governing hover-intent, keyboard focus-visible,
 * touch tap-to-toggle, Escape dismissal, and act-change resets.
 */
export function reduceBioBriefState(
  state: BioBriefState,
  action: BioBriefAction
): BioBriefState {
  switch (action.type) {
    case 'HOVER_INTENT_FIRED':
      return state.hoverOpen ? state : { ...state, hoverOpen: true };
    case 'POINTER_LEAVE':
      return state.hoverOpen ? { ...state, hoverOpen: false } : state;
    case 'FOCUS_VISIBLE':
      return state.focusOpen ? state : { ...state, focusOpen: true };
    case 'BLUR':
      return state.focusOpen || state.touchPinned
        ? { ...state, focusOpen: false, touchPinned: false }
        : state;
    case 'TOUCH_TAP':
      return {
        hoverOpen: false,
        focusOpen: false,
        touchPinned: !state.touchPinned,
      };
    case 'DISMISS':
    case 'ACT_CHANGED':
      return INITIAL_BIO_BRIEF_STATE;
    default:
      return state;
  }
}
