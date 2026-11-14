/** Ephemeral UI state (not persisted in localStorage). */

let cashBoardEditing = false;
let triviaRevealed = false;
/** @type {Set<string>} */
let triviaAwarded = new Set();
let jarAnimating = false;
let auctionAwaitingSettlement = false;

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