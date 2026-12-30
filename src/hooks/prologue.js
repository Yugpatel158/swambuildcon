/* The home-page opening plays once per page load, and only when the visit starts on the home page.
   App claims it (so the regular splash steps aside); the hero then consumes it. */
const state = { pending: false, claimed: false };

export function claimPrologue(pathname) {
  if (!state.claimed) {
    state.claimed = true;
    state.pending = pathname === "/";
  }
  return state.pending;
}

export const prologuePending = () => state.pending;

export function finishPrologue() {
  state.pending = false;
}
