import { KUSTANBORTER_AUCTION_ITEMS } from "./auctionItemsKustanborter.js";
import { KUSTANBORTER_TUNE_SONGS } from "./tuneSongsKustanborter.js";

export const night2 = {
  id: 2,
  label: "The Kustanborter Kringle Klash",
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
        "In A Christmas Story, what \"major award\" does Ralphie's dad win?",
      answer: "A leg lamp",
    },
    {
      question: "Unscramble..\nGNIKTOCS",
      answer: "STOCKING",
    },
    {
      question:
        "Which doll, sold with \"adoption papers,\" set off fights in stores in 1983?",
      answer: "Cabbage Patch Kids",
    },
    {
      question: "Which country started the Christmas tree tradition?",
      answer: "Germany",
    },
    {
      question: "In How the Grinch Stole Christmas, what's the name of the Grinch's dog?",
      answer: "Max",
    },
    {
      question: "Which robotic hamsters were 2009's hot Christmas gift?",
      answer: "Zhu Zhu Pets",
    },
    {
      question:
        "Which candy's ad has two characters meet Santa, and both faint and say \"He does exist!\"?",
      answer: "M&M's",
    },
    {
      question: "In 1952, what became the first toy ever advertised on TV?",
      answer: "Mr. Potato Head",
    },
    {
      question:
        "Finish the line: \"Not a creature was stirring, not even a ___.\"",
      answer: "Mouse",
    },
    {
      question: "In Home Alone, what do the burglars call themselves?",
      answer: "The Wet Bandits",
    },
    {
      question: "Unscramble..\nHPRODLU",
      answer: "RUDOLPH",
    },
    {
      question:
        "Which elf doll, sold with a book since 2005, keeps watch on kids for Santa?",
      answer: "Elf on the Shelf",
    },
    {
      question:
        "In Miracle on 34th Street, which department store hires Kris Kringle as its Santa?",
      answer: "Macy's",
    },
    {
      question: "Which \"action figure\" did Hasbro launch for boys in 1964?",
      answer: "G.I. Joe",
    },
    {
      question: "What do Dutch children put out for Sinterklaas to fill?",
      answer: "Their shoes",
    },
  ],
};
