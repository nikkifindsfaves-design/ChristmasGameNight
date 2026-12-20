/** Ephemeral UI state (not persisted in localStorage). */

let cashBoardEditing = false;
let triviaRevealed = false;
/** @type {Set<string>} */
let triviaAwarded = new Set();
let jarAnimating = false;
let auctionAwaitingSettlement = false;
let smithMenuWelcomePending = false;
let smithMenuWelcomeDismissed = false;
/** Game id when Smith should play a game intro on next mount (set from menu only). */
let smithGameIntroPending = null;
let snowmanMenuWelcomePending = false;
let snowmanMenuWelcomeDismissed = false;
/** Game id when Kringle Klash should play a game intro on next mount (set from menu only). */
let snowmanGameIntroPending = null;

export function isCashBoardEditing() {
  return cashBoardEditing;
}

export function setCashBoardEditing(value) {
  cashBoardEditing = value;
}

export function isTriviaRevealed() {
  return triviaRevealed;
}

export function setTriviaRevealed(value) {
  triviaRevealed = value;
}

export function getTriviaAwarded() {
  return triviaAwarded;
}

export function resetTriviaAwarded() {
  triviaAwarded = new Set();
}

export function addTriviaAwarded(name) {
  triviaAwarded.add(name);
}

export function deleteTriviaAwarded(name) {
  triviaAwarded.delete(name);
}

export function hasTriviaAwarded(name) {
  return triviaAwarded.has(name);
}

export function resetTriviaSession() {
  triviaRevealed = false;
  triviaAwarded = new Set();
}

export function isJarAnimating() {
  return jarAnimating;
}

export function setJarAnimating(value) {
  jarAnimating = value;
}

export function isAuctionAwaitingSettlement() {
  return auctionAwaitingSettlement;
}

export function setAuctionAwaitingSettlement(value) {
  auctionAwaitingSettlement = value;
}

export function clearAuctionSession() {
  auctionAwaitingSettlement = false;
}

/** True after choosing Smith Sleigh-Off until the menu welcome audio has started. */
export function isSmithMenuWelcomePending() {
  return smithMenuWelcomePending;
}

export function setSmithMenuWelcomePending(value) {
  smithMenuWelcomePending = Boolean(value);
  if (smithMenuWelcomePending) smithMenuWelcomeDismissed = false;
}

/** True after the menu welcome finished or was skipped until Night 1 is chosen from home again. */
export function isSmithMenuWelcomeDismissed() {
  return smithMenuWelcomeDismissed;
}

export function markSmithMenuWelcomeDismissed() {
  smithMenuWelcomeDismissed = true;
}

export function consumeSmithMenuWelcomePending() {
  if (!smithMenuWelcomePending) return false;
  smithMenuWelcomePending = false;
  return true;
}

export function setSmithGameIntroPending(gameId) {
  smithGameIntroPending = gameId;
}

/** @returns {boolean} True if this game was queued from the menu and the flag is cleared. */
export function takeSmithGameIntroPending(gameId) {
  if (smithGameIntroPending !== gameId) return false;
  smithGameIntroPending = null;
  return true;
}

export function isSmithGameIntroQueued(gameId) {
  return smithGameIntroPending === gameId;
}

/** True after choosing Kringle Klash until the menu welcome audio has started. */
export function isSnowmanMenuWelcomePending() {
  return snowmanMenuWelcomePending;
}

export function setSnowmanMenuWelcomePending(value) {
  snowmanMenuWelcomePending = Boolean(value);
  if (snowmanMenuWelcomePending) snowmanMenuWelcomeDismissed = false;
}

export function isSnowmanMenuWelcomeDismissed() {
  return snowmanMenuWelcomeDismissed;
}

export function markSnowmanMenuWelcomeDismissed() {
  snowmanMenuWelcomeDismissed = true;
}

export function consumeSnowmanMenuWelcomePending() {
  if (!snowmanMenuWelcomePending) return false;
  snowmanMenuWelcomePending = false;
  return true;
}

export function setSnowmanGameIntroPending(gameId) {
  snowmanGameIntroPending = gameId;
}

/** @returns {boolean} True if this game was queued from the menu and the flag is cleared. */
export function takeSnowmanGameIntroPending(gameId) {
  if (snowmanGameIntroPending !== gameId) return false;
  snowmanGameIntroPending = null;
  return true;
}

export function isSnowmanGameIntroQueued(gameId) {
  return snowmanGameIntroPending === gameId;
}