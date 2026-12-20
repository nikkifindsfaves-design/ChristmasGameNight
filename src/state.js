import { HEADBANDS_MAX_ROUND, headbandsCashForRound } from "./headbandsCash.js";
import { night1 } from "./data/night1.js";
import { night2 } from "./data/night2.js";
import { TUNE_MAX_NOTES } from "./tuneCueTimes.js";

const BUNDLED_NIGHTS = { 1: night1, 2: night2 };

export const MAX_AUCTION_ITEMS = 40;

const STORAGE_KEY = "christmasgamenight-v1";

export const STARTING_CASH = 500;

export const REWARDS = {
  triviaCorrect: 50,
  jarPlace1: 500,
  jarPlace2: 300,
  jarPlace3: 150,
};

const defaultJarWinners = () => ({ 1: null, 2: null, 3: null });

const defaultTuneTeams = () => ({ team1: [], team2: [] });

const defaultTuneTeamPoints = () => ({ team1: 0, team2: 0 });

const defaultNightState = () => ({
  players: [],
  scores: {},
  triviaIndex: 0,
  jarCount: null,
  jarRevealed: false,
  jarWinners: defaultJarWinners(),
  tuneTeams: defaultTuneTeams(),
  tuneSongIndex: 0,
  tuneNotesRevealed: 0,
  tuneTitleRevealed: false,
  tuneClips: {},
  tuneTeamPoints: defaultTuneTeamPoints(),
  auctionStarted: false,
  auctionItemIndex: 0,
  headbandsPhase: null,
  headbandsRound: 0,
  headbandsFinished: [],
  headbandsRoundChecked: [],
});

const defaultGameSettingsNight = () => ({
  jarTargetCount: null,
  auctionItems: null,
});

function defaultGameSettings() {
  return { 1: defaultGameSettingsNight(), 2: defaultGameSettingsNight() };
}

function cloneAuctionItems(items) {
  return items.map((item) => ({
    lot: item.lot ?? "",
    clue: item.clue ?? "",
    startingBid: item.startingBid ?? 0,
    minRaise: item.minRaise ?? 25,
  }));
}

function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        night: null,
        nights: { 1: defaultNightState(), 2: defaultNightState() },
        gameSettings: defaultGameSettings(),
      };
    }
    const parsed = JSON.parse(raw);
    if (!parsed.gameSettings) parsed.gameSettings = defaultGameSettings();
    return parsed;
  } catch {
    return {
      night: null,
      nights: { 1: defaultNightState(), 2: defaultNightState() },
      gameSettings: defaultGameSettings(),
    };
  }
}

let appState = loadAll();

function ensureGameSettingsState() {
  if (!appState.gameSettings) appState.gameSettings = defaultGameSettings();
  for (const id of [1, 2]) {
    const key = String(id);
    if (!appState.gameSettings[key]) appState.gameSettings[key] = defaultGameSettingsNight();
    const s = appState.gameSettings[key];
    if (s.jarTargetCount === undefined) s.jarTargetCount = null;
    if (s.auctionItems === undefined) s.auctionItems = null;
  }
}

ensureGameSettingsState();

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    throw new Error("STORAGE_FULL");
  }
}

export function getState() {
  return appState;
}

export function getGameSettings(nightId) {
  ensureGameSettingsState();
  const s = appState.gameSettings[String(nightId)];
  return {
    jarTargetCount: s.jarTargetCount ?? null,
    auctionItems: s.auctionItems ? cloneAuctionItems(s.auctionItems) : null,
  };
}

export function setGameSettings(nightId, partial) {
  ensureGameSettingsState();
  const s = appState.gameSettings[String(nightId)];
  if (partial.jarTargetCount !== undefined) {
    s.jarTargetCount = partial.jarTargetCount;
  }
  if (partial.auctionItems !== undefined) {
    s.auctionItems =
      partial.auctionItems === null ? null : cloneAuctionItems(partial.auctionItems);
  }
  save();
}

export function getJarTargetCount(nightId) {
  ensureGameSettingsState();
  const v = appState.gameSettings[String(nightId)]?.jarTargetCount;
  if (v == null) return null;
  const n = Math.round(Number(v));
  if (!Number.isFinite(n) || n < 1 || n > 999) return null;
  return n;
}

export function getEffectiveAuctionItems(nightId) {
  ensureGameSettingsState();
  const custom = appState.gameSettings[String(nightId)]?.auctionItems;
  if (custom && Array.isArray(custom) && custom.length) {
    return cloneAuctionItems(custom);
  }
  const bundled = BUNDLED_NIGHTS[nightId]?.auctionItems ?? [];
  return cloneAuctionItems(bundled);
}

export function clampAuctionProgress(nightId) {
  const night = ensureNight(nightId);
  const count = getEffectiveAuctionItems(nightId).length;
  const idx = night.auctionItemIndex ?? 0;
  if (count > 0 && idx >= count) {
    night.auctionItemIndex = count;
    save();
  }
}

export function setNight(nightId) {
  appState.night = nightId;
  save();
}

export function clearNightSelection() {
  appState.night = null;
  save();
}

export function getNightData() {
  const id = appState.night;
  if (!id) return null;
  return appState.nights[String(id)] ?? defaultNightState();
}

function ensureNight(nightId) {
  const key = String(nightId);
  if (!appState.nights[key]) appState.nights[key] = defaultNightState();
  const night = appState.nights[key];
  if (night.jarCount === undefined) night.jarCount = null;
  if (night.jarRevealed === undefined) night.jarRevealed = false;
  if (!night.jarWinners) night.jarWinners = defaultJarWinners();
  if (!night.tuneTeams) night.tuneTeams = defaultTuneTeams();
  if (night.tuneSongIndex === undefined) night.tuneSongIndex = 0;
  if (night.tuneNotesRevealed === undefined) night.tuneNotesRevealed = 0;
  if (night.tuneTitleRevealed === undefined) night.tuneTitleRevealed = false;
  if (!night.tuneClips) night.tuneClips = {};
  if (!night.tuneTeamPoints) night.tuneTeamPoints = defaultTuneTeamPoints();
  if (night.auctionStarted === undefined) night.auctionStarted = false;
  if (night.auctionItemIndex === undefined) night.auctionItemIndex = 0;
  if (night.headbandsPhase === undefined) night.headbandsPhase = null;
  if (night.headbandsRound === undefined) night.headbandsRound = 0;
  if (!night.headbandsFinished) night.headbandsFinished = [];
  if (!night.headbandsRoundChecked) night.headbandsRoundChecked = [];
  return night;
}

export function setPlayers(nightId, names) {
  const night = ensureNight(nightId);
  const trimmed = names.map((n) => n.trim()).filter(Boolean);
  night.players = trimmed;
  const nextScores = {};
  for (const name of trimmed) {
    nextScores[name] = night.scores[name] ?? STARTING_CASH;
  }
  night.scores = nextScores;
  save();
}

export function addCash(nightId, playerName, amount) {
  const night = ensureNight(nightId);
  if (!(playerName in night.scores)) return;
  night.scores[playerName] += amount;
  save();
}

export function clearNightScores(nightId) {
  const night = ensureNight(nightId);
  for (const name of night.players) {
    night.scores[name] = STARTING_CASH;
  }
  save();
}

/** Remove every player and zero the scoreboard for this night. */
export function clearNightRoster(nightId) {
  const night = ensureNight(nightId);
  night.players = [];
  night.scores = {};
  night.triviaIndex = 0;
  night.tuneTeams = defaultTuneTeams();
  night.tuneSongIndex = 0;
  night.tuneNotesRevealed = 0;
  night.tuneTitleRevealed = false;
  night.tuneTeamPoints = defaultTuneTeamPoints();
  night.jarCount = null;
  night.jarRevealed = false;
  night.jarWinners = defaultJarWinners();
  night.auctionStarted = false;
  night.auctionItemIndex = 0;
  resetHeadbandsGame(nightId);
  save();
}

export function getHeadbandsState(nightId) {
  const night = ensureNight(nightId);
  return {
    phase: night.headbandsPhase ?? null,
    round: night.headbandsRound ?? 0,
    finished: [...(night.headbandsFinished ?? [])],
    roundChecked: [...(night.headbandsRoundChecked ?? [])],
  };
}

export function startHeadbandsGame(nightId) {
  const night = ensureNight(nightId);
  night.headbandsPhase = "playing";
  night.headbandsRound = 1;
  night.headbandsFinished = [];
  night.headbandsRoundChecked = [];
  save();
}

export function setHeadbandsPlayerChecked(nightId, playerName, checked) {
  const night = ensureNight(nightId);
  if ((night.headbandsFinished ?? []).includes(playerName)) return;
  let list = night.headbandsRoundChecked ?? [];
  if (checked) {
    if (!list.includes(playerName)) list = [...list, playerName];
  } else {
    list = list.filter((n) => n !== playerName);
  }
  night.headbandsRoundChecked = list;
  save();
}

export function resetHeadbandsGame(nightId) {
  const night = ensureNight(nightId);
  night.headbandsPhase = null;
  night.headbandsRound = 0;
  night.headbandsFinished = [];
  night.headbandsRoundChecked = [];
  save();
}

/**
 * Pay checked players for the current round, then advance or end the game.
 * @returns {{ done: boolean }}
 */
export function advanceHeadbandsRound(nightId) {
  const night = ensureNight(nightId);
  if (night.headbandsPhase !== "playing") return { done: true };

  const round = night.headbandsRound ?? 1;
  const amount = headbandsCashForRound(round);
  const finished = new Set(night.headbandsFinished ?? []);

  for (const name of night.headbandsRoundChecked ?? []) {
    if (!night.players.includes(name) || finished.has(name)) continue;
    addCash(nightId, name, amount);
    finished.add(name);
  }

  night.headbandsFinished = [...finished];
  night.headbandsRoundChecked = [];

  const remaining = night.players.filter((p) => !finished.has(p));
  const roundEnded = round >= HEADBANDS_MAX_ROUND;
  if (remaining.length === 0 || roundEnded) {
    night.headbandsPhase = "done";
    save();
    return { done: true };
  }

  night.headbandsRound = round + 1;
  save();
  return { done: false };
}

export function getAuctionState(nightId) {
  const night = ensureNight(nightId);
  return {
    started: Boolean(night.auctionStarted),
    itemIndex: night.auctionItemIndex ?? 0,
  };
}

export function startAuction(nightId) {
  const night = ensureNight(nightId);
  night.auctionStarted = true;
  night.auctionItemIndex = 0;
  save();
}

/** @returns {boolean} true if another item remains */
export function advanceAuctionItem(nightId, itemCount) {
  const night = ensureNight(nightId);
  const next = (night.auctionItemIndex ?? 0) + 1;
  night.auctionItemIndex = next;
  save();
  return next < itemCount;
}

export function resetAuctionRound(nightId) {
  const night = ensureNight(nightId);
  night.auctionStarted = false;
  night.auctionItemIndex = 0;
  save();
}

export function setPlayerScores(nightId, amountsByName) {
  const night = ensureNight(nightId);
  for (const [name, raw] of Object.entries(amountsByName)) {
    if (!(name in night.scores)) continue;
    const n = Number(raw);
    night.scores[name] = Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
  }
  save();
}

/** Deduct a winning auction bid from one player. Returns false if invalid. */
export function applyAuctionWin(nightId, playerName, bidAmount) {
  const night = ensureNight(nightId);
  const key = night.players.find((p) => p === playerName);
  if (!key || !(key in night.scores)) return false;
  const deduct = Math.round(Number(bidAmount));
  if (!Number.isFinite(deduct) || deduct <= 0) return false;
  night.scores[key] = Math.max(0, (night.scores[key] ?? 0) - deduct);
  save();
  return true;
}

export function getTriviaIndex(nightId) {
  return ensureNight(nightId).triviaIndex;
}

export function setTriviaIndex(nightId, index) {
  ensureNight(nightId).triviaIndex = index;
  save();
}

export function getJarNightState(nightId) {
  const night = ensureNight(nightId);
  return {
    count: night.jarCount,
    revealed: Boolean(night.jarRevealed),
    winners: { ...defaultJarWinners(), ...night.jarWinners },
  };
}

export function setJarCount(nightId, count) {
  const night = ensureNight(nightId);
  night.jarCount = count;
  night.jarRevealed = true;
  save();
}

export function setJarWinner(nightId, place, playerName) {
  const night = ensureNight(nightId);
  night.jarWinners[String(place)] = playerName;
  save();
}

export function clearJarWinners(nightId) {
  const night = ensureNight(nightId);
  night.jarWinners = defaultJarWinners();
  save();
}

export function getTuneTeams(nightId) {
  const night = ensureNight(nightId);
  const teams = night.tuneTeams ?? defaultTuneTeams();
  return {
    team1: [...(teams.team1 ?? [])],
    team2: [...(teams.team2 ?? [])],
  };
}

export function setTuneTeams(nightId, team1, team2) {
  const night = ensureNight(nightId);
  night.tuneTeams = {
    team1: [...team1],
    team2: [...team2],
  };
  save();
}

export function getTuneRound(nightId) {
  const night = ensureNight(nightId);
  return {
    songIndex: night.tuneSongIndex ?? 0,
    notesRevealed: night.tuneNotesRevealed ?? 0,
    titleRevealed: Boolean(night.tuneTitleRevealed),
  };
}

export function setTuneTitleRevealed(nightId, revealed) {
  ensureNight(nightId).tuneTitleRevealed = Boolean(revealed);
  save();
}

export function setTuneNotesRevealed(nightId, count) {
  ensureNight(nightId).tuneNotesRevealed = Math.max(0, Math.min(TUNE_MAX_NOTES, count));
  save();
}

export function setTuneSongIndex(nightId, index) {
  ensureNight(nightId).tuneSongIndex = Math.max(0, index);
  save();
}

export function resetTuneSongRound(nightId) {
  const night = ensureNight(nightId);
  night.tuneNotesRevealed = 0;
  night.tuneTitleRevealed = false;
  save();
}

export function advanceTuneSong(nightId) {
  const night = ensureNight(nightId);
  night.tuneSongIndex = (night.tuneSongIndex ?? 0) + 1;
  night.tuneNotesRevealed = 0;
  night.tuneTitleRevealed = false;
  save();
}

export function getTuneTeamPoints(nightId) {
  const night = ensureNight(nightId);
  const p = night.tuneTeamPoints ?? defaultTuneTeamPoints();
  return { team1: p.team1 ?? 0, team2: p.team2 ?? 0 };
}

export function addTuneTeamPoints(nightId, team, amountPerPlayer, playerCount) {
  const night = ensureNight(nightId);
  if (!night.tuneTeamPoints) night.tuneTeamPoints = defaultTuneTeamPoints();
  const key = team === 1 ? "team1" : "team2";
  const add = Math.max(0, amountPerPlayer) * Math.max(0, playerCount);
  night.tuneTeamPoints[key] = (night.tuneTeamPoints[key] ?? 0) + add;
  save();
}

/** New Name That Tune session from team split → play */
/** After removing a song from the list, shift clip slots so saved audio stays on the right title. */
export function remapTuneClipsAfterSongRemoval(nightId, removedIndex) {
  const night = ensureNight(nightId);
  const old = night.tuneClips ?? {};
  const next = {};
  for (const [key, clip] of Object.entries(old)) {
    const k = Number(key);
    if (!Number.isFinite(k) || k === removedIndex) continue;
    const newK = k > removedIndex ? k - 1 : k;
    next[String(newK)] = clip;
  }
  night.tuneClips = next;
  save();
  return { old, next };
}

export function resetTunePlaySession(nightId) {
  const night = ensureNight(nightId);
  night.tuneSongIndex = 0;
  night.tuneNotesRevealed = 0;
  night.tuneTitleRevealed = false;
  night.tuneTeamPoints = defaultTuneTeamPoints();
  save();
}

export function replaceTuneClips(nightId, clips) {
  const night = ensureNight(nightId);
  night.tuneClips = { ...clips };
  save();
}

export function getTuneClip(nightId, songIndex) {
  const night = ensureNight(nightId);
  return night.tuneClips[String(songIndex)] ?? null;
}

export function hasTuneClipAudio(clip) {
  return Boolean(clip?.hasAudio || clip?.audioDataUrl);
}

export function setTuneClipMeta(nightId, songIndex, notes, cues = null) {
  const night = ensureNight(nightId);
  const entry = {
    notes: notes.map(({ freq, dur, gap, label }) => ({
      freq,
      dur,
      gap: gap ?? 0.07,
      label,
    })),
    hasAudio: true,
  };
  if (cues?.noteStarts?.length === notes.length && cues?.noteEnds?.length === notes.length) {
    entry.noteStarts = cues.noteStarts;
    entry.noteEnds = cues.noteEnds;
  }
  night.tuneClips[String(songIndex)] = entry;
  save();
}

/** Remove meta; delete audio in IndexedDB via clearTuneClip in tuneClips.js */
export function clearTuneClipMeta(nightId, songIndex) {
  const night = ensureNight(nightId);
  delete night.tuneClips[String(songIndex)];
  save();
}

export function resetJarRound(nightId) {
  const night = ensureNight(nightId);
  night.jarCount = null;
  night.jarRevealed = false;
  night.jarWinners = defaultJarWinners();
  save();
}

export function resetAllData() {
  const prev = appState.nights ?? {};
  const fresh = (nightId) => {
    const n = defaultNightState();
    const kept = prev[String(nightId)]?.tuneClips;
    if (kept && Object.keys(kept).length) n.tuneClips = { ...kept };
    return n;
  };
  appState = {
    night: null,
    nights: { 1: fresh(1), 2: fresh(2) },
    gameSettings: defaultGameSettings(),
  };
  save();
}
