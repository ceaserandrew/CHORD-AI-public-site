import type { TopbarSection } from './navigation';

export type TopbarSectionId = TopbarSection['id'];

export const TOPBAR_HOVER_OPEN_DELAY_MS = 90;
export const TOPBAR_HOVER_CLOSE_DELAY_MS = 140;

export interface TopbarUIState {
  activeSectionId: TopbarSectionId | null;
  searchOpen: boolean;
  mobileOpen: boolean;
}

export type TopbarUIAction =
  | { type: 'OPEN_SECTION'; sectionId: TopbarSectionId }
  | { type: 'TOGGLE_SECTION'; sectionId: TopbarSectionId }
  | { type: 'CLOSE_SECTION' }
  | { type: 'OPEN_SEARCH' }
  | { type: 'CLOSE_SEARCH' }
  | { type: 'TOGGLE_SEARCH' }
  | { type: 'OPEN_MOBILE' }
  | { type: 'CLOSE_MOBILE' }
  | { type: 'DISMISS_ALL' };

export const INITIAL_TOPBAR_STATE: TopbarUIState = {
  activeSectionId: null,
  searchOpen: false,
  mobileOpen: false,
};

/**
 * Pure state machine governing desktop Mega-Menu, Search sheet, and Mobile drawer.
 * Enforces mutual exclusion so overlays never stack over each other.
 */
export function reduceTopbarState(
  state: TopbarUIState,
  action: TopbarUIAction
): TopbarUIState {
  switch (action.type) {
    case 'OPEN_SECTION':
      return {
        activeSectionId: action.sectionId,
        searchOpen: false,
        mobileOpen: false,
      };
    case 'TOGGLE_SECTION':
      return {
        activeSectionId:
          state.activeSectionId === action.sectionId ? null : action.sectionId,
        searchOpen: false,
        mobileOpen: false,
      };
    case 'CLOSE_SECTION':
      if (state.activeSectionId === null) return state;
      return {
        ...state,
        activeSectionId: null,
      };
    case 'OPEN_SEARCH':
      return {
        activeSectionId: null,
        searchOpen: true,
        mobileOpen: false,
      };
    case 'CLOSE_SEARCH':
      if (!state.searchOpen) return state;
      return {
        ...state,
        searchOpen: false,
      };
    case 'TOGGLE_SEARCH':
      return {
        activeSectionId: null,
        searchOpen: !state.searchOpen,
        mobileOpen: false,
      };
    case 'OPEN_MOBILE':
      return {
        activeSectionId: null,
        searchOpen: false,
        mobileOpen: true,
      };
    case 'CLOSE_MOBILE':
      if (!state.mobileOpen) return state;
      return {
        ...state,
        mobileOpen: false,
      };
    case 'DISMISS_ALL':
      if (
        state.activeSectionId === null &&
        !state.searchOpen &&
        !state.mobileOpen
      ) {
        return state;
      }
      return INITIAL_TOPBAR_STATE;
    default:
      return state;
  }
}
