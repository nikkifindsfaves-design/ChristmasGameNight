import { KUSTANBORTER_AUCTION_ITEMS } from "./auctionItemsKustanborter.js";
import { KUSTANBORTER_TUNE_SONGS } from "./tuneSongsKustanborter.js";

export const night2 = {
  id: 2,
  label: "Kringle Klash",
  jarCandy: "mms",
  tuneSongs: KUSTANBORTER_TUNE_SONGS,
  pictionaryTeamCash: [
    { label: "Guessed in 30 seconds or less", amount: 150 },
    { label: "31 to 60 seconds", amount: 100 },
    { label: "61 to 90 seconds", amount: 50 },
    { label: "Time's up", amount: 0 },
  ],
  pictionaryGameRules: [
    "Split into two teams. Each round, one person from each team draws.",
    "The drawer secretly gets a Christmas movie title.",
    "Draw it on the big whiteboard. No letters, no numbers and no talking!",
    "Your team has 90 seconds to guess it.",
    "The faster your team gets it, the more Christmas Cash everyone on the team wins.",
    "Teams take turns. 4 rounds each.",
  ],
  mysteryGameRules: [
    "Draw a card from the hat and put it on your headband. No peeking!",
    "Ask only yes or no questions. Everyone else answers.",
    "On your turn, ask one question, then make one guess.",
    "Guess right and you're done. The sooner you get it, the more Christmas Cash you win.",
    "Still guessing in round 10? We'll hum it for you.",
  ],
  games: [
    { id: "trivia", name: "Christmas Trivia", icon: "❓" },
    { id: "jar", name: "Guess the Jar", icon: "🫙" },
    { id: "tune", name: "Name That Tune", icon: "🎵" },
    { id: "placeholder", name: "Headbandz - Christmas Tunes", icon: "🎁" },
  ],
  auctionGiftCount: 31,
  auctionItems: KUSTANBORTER_AUCTION_ITEMS,
  trivia: [
    {
      question:
        "In The Santa Clause, what's the name of Tim Allen's character?",
      answer: "Scott Calvin",
    },
    {
      question: "Unscramble..\nGNIKTOCS",
      answer: "STOCKING",
    },
    {
      question:
        "Which furry talking toy caused store stampedes in 1998?",
      answer: "Furby",
    },
    {
      question: "What spice gives eggnog its classic flavor?",
      answer: "Nutmeg",
    },
    {
      question:
        "In It's a Wonderful Life, what happens every time a bell rings?",
      answer: "An angel gets its wings",
    },
    {
      question:
        "Which Toy Story space ranger toy sold out at Christmas 1995?",
      answer: "Buzz Lightyear",
    },
    {
      question: "Which soft drink uses polar bears in its holiday ads?",
      answer: "Coca-Cola",
    },
    {
      question:
        "Which spring toy, sold at Gimbels in 1945, was invented by accident by a naval engineer?",
      answer: "Slinky",
    },
    {
      question:
        "Finish the line: \"...a little round belly, that shook when he laughed, like a bowlful of ___.\"",
      answer: "Jelly",
    },
    {
      question:
        "In Jingle All the Way, what toy is Arnold Schwarzenegger desperate to buy?",
      answer: "Turbo-Man",
    },
    {
      question: "Unscramble..\nHPRODLU",
      answer: "RUDOLPH",
    },
    {
      question:
        "Which handheld digital pet, which you had to feed and clean up after, was a 1997 craze?",
      answer: "Tamagotchi",
    },
    {
      question:
        "Which talking teddy bear read stories from cassette tapes in 1985?",
      answer: "Teddy Ruxpin",
    },
    {
      question:
        "Which Mattel doll, launched in 1959, was named after its creator's daughter?",
      answer: "Barbie",
    },
    {
      question:
        "What did people put on Christmas trees before electric lights?",
      answer: "Candles",
    },
  ],
};
