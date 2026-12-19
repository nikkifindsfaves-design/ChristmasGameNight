import { SMITH_AUCTION_ITEMS } from "./auctionItemsSmith.js";
import { SMITH_TUNE_SONGS } from "./tuneSongsSmith.js";

export const night1 = {
  id: 1,
  label: "The Smith Sleigh-Off",
  jarCandy: "mms",
  tuneSongs: SMITH_TUNE_SONGS,
  triviaGameRules: [
    "Rule bullet one.",
    "Rule bullet two.",
    "Rule bullet three.",
  ],
  mysteryGameRules: [
    "Draw a card from the hat and put it on your headband. No peeking!",
    "Ask only yes or no questions. Everyone else answers.",
    "On your turn, ask one question, then make one guess.",
    "Guess right and you're done. The sooner you get it, the more Christmas Cash you win.",
    "Still guessing in round 10? We'll act it out for you.",
  ],
  games: [
    { id: "trivia", name: "Christmas Trivia", icon: "❓" },
    { id: "jar", name: "Guess the Jar", icon: "🫙" },
    { id: "tune", name: "Name That Tune", icon: "🎵" },
    { id: "placeholder", name: "Headbandz - Characters", icon: "🎁" },
  ],
  auctionGiftCount: 32,
  auctionItems: SMITH_AUCTION_ITEMS,
  trivia: [
    {
      question: "Unscramble..\nNETILS",
      answer: "TINSEL",
    },
    {
      question: "In the 1964 Rudolph special, what does Hermey the elf want to be?",
      answer: "A dentist",
    },
    {
      question:
        "Which Wham-O toy sold millions in 1958 and was spun around the waist?",
      answer: "Hula Hoop",
    },
    {
      question: "Which candy rings like bells in a classic Christmas TV ad?",
      answer: "Hershey's Kisses",
    },
    {
      question:
        "Which Nintendo console was nearly impossible to find at Christmas 2006?",
      answer: "The Wii",
    },
    {
      question: "Name one of the three reindeer of Santa's whose names start with D.",
      answer: "Dasher, Dancer or Donner (also Donder)",
    },
    {
      question:
        "Which squishy, pillow-like stuffed animals became a 2020s craze?",
      answer: "Squishmallows",
    },
    {
      question:
        "In Die Hard, what's the name of the building where the Christmas party is held?",
      answer: "Nakatomi Plaza",
    },
    {
      question: "Unscramble..\nNEMRTAON",
      answer: "ORNAMENT",
    },
    {
      question:
        "Which store's Christmas toy catalog was nicknamed the \"Wish Book\"?",
      answer: "Sears",
    },
    {
      question: "In Japan, which fast food chain do many families eat for Christmas dinner?",
      answer: "KFC",
    },
    {
      question:
        "Which Sesame Street toy that laughed when you squeezed it was 1996's must-have gift?",
      answer: "Tickle Me Elmo",
    },
    {
      question: "The poinsettia is native to which country?",
      answer: "Mexico",
    },
    {
      question: "In Elf, name one of the four main elf food groups.",
      answer: "Candy, candy canes, candy corn or syrup",
    },
    {
      question: "In A Christmas Carol, what's the name of Scrooge's dead business partner?",
      answer: "Jacob Marley",
    },
  ],
};
