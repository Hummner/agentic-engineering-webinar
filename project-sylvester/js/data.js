"use strict";

/*
 * Epic 1 uses multiple-choice questions for all 12 stages so the whole battery
 * can be played through. Epic 2 replaces stages 5, 7, 9 and 11 with the text
 * and speed-click mini-games from the hardened spec.
 */
const STAGES = [
  {
    stage: 1,
    type: "mc",
    fuseLabel: "Lunte 1",
    question: "Welches Land feiert den Jahreswechsel traditionell als erstes?",
    options: ["Australien", "Neuseeland", "Kiribati (Line Islands)", "Fidschi"],
    correctIndex: 2,
    hint: "Es liegt ganz weit östlich, direkt an der Datumsgrenze.",
    reward: "✨ Funke gezündet — Stufe 1 brennt!"
  },
  {
    stage: 2,
    type: "mc",
    fuseLabel: "Lunte 2",
    question: "Was wird in Deutschland an Silvester traditionell gegossen, um die Zukunft zu deuten?",
    options: ["Wachs", "Blei", "Zinn", "Wasser"],
    correctIndex: 1,
    hint: "Das Metall ist grau und schwer.",
    reward: "🎇 Die zweite Lunte zischt!"
  },
  {
    stage: 3,
    type: "mc",
    fuseLabel: "Lunte 3",
    question: "Wozu wurden Feuerwerke ursprünglich gezündet?",
    options: [
      "um die Ernte zu feiern",
      "um böse Geister zu vertreiben",
      "um den König zu ehren",
      "um den Sommer zu begrüßen"
    ],
    correctIndex: 1,
    hint: "Der Lärm sollte etwas Böses verscheuchen.",
    reward: "🧨 Stufe 3 ist gezündet!"
  },
  {
    stage: 4,
    type: "mc",
    fuseLabel: "Lunte 4",
    question: "In welchem Land isst man zu Mitternacht traditionell 12 Weintrauben?",
    options: ["Italien", "Spanien", "Frankreich", "Griechenland"],
    correctIndex: 1,
    hint: "Zu jedem Glockenschlag eine Traube.",
    reward: "🍇 Zwölf Trauben, ein Funke — Stufe 4 brennt!"
  },
  {
    stage: 5,
    type: "mc",
    fuseLabel: "Lunte 5",
    question: "Was isst man in Italien an Silvester traditionell für Glück?",
    options: ["Linsen", "Reis", "Nudeln", "Kartoffeln"],
    correctIndex: 0,
    hint: "Sie sehen aus wie kleine Münzen.",
    reward: "🪙 Glück und Linsen — Stufe 5 leuchtet!"
  },
  {
    stage: 6,
    type: "mc",
    fuseLabel: "Lunte 6",
    question: "Welcher Beruf gilt in Deutschland als Glücksbringer?",
    options: ["Bäcker", "Schornsteinfeger", "Lehrer", "Gärtner"],
    correctIndex: 1,
    hint: "Er hat mit Ruß und Schornsteinen zu tun.",
    reward: "🧹 Ruß und Glück — Stufe 6 brennt!"
  },
  {
    stage: 7,
    type: "mc",
    fuseLabel: "Lunte 7",
    question: "Welcher kurze Film gehört für viele in Deutschland zu Silvester?",
    options: ["Dinner for One", "Der kleine Prinz", "Die Feuerzangenbowle", "Sissi"],
    correctIndex: 0,
    hint: "Ein Sketch mit Butler James.",
    reward: "📺 Butler James nickt — Stufe 7 zündet!"
  },
  {
    stage: 8,
    type: "mc",
    fuseLabel: "Lunte 8",
    question: "Welche Farbe trägt man in Brasilien an Silvester traditionell für Glück?",
    options: ["Weiß", "Schwarz", "Rot", "Lila"],
    correctIndex: 0,
    hint: "Die Farbe steht für Frieden.",
    reward: "🤍 Weiß wie Frieden — Stufe 8 leuchtet!"
  },
  {
    stage: 9,
    type: "mc",
    fuseLabel: "Lunte 9",
    question: "Welches Feuerwerkselement steigt zuerst in den Himmel?",
    options: ["Fontäne", "Rakete", "Wunderkerze", "Böller"],
    correctIndex: 1,
    hint: "Sie fliegt nach oben und explodiert.",
    reward: "🚀 Die Rakete steigt — Stufe 9 brennt!"
  },
  {
    stage: 10,
    type: "mc",
    fuseLabel: "Lunte 10",
    question: "Was ist ein Blindgänger?",
    options: [
      "ein besonders lauter Böller",
      "ein Feuerwerkskörper, der nicht zündet",
      "eine Rakete mit zwei Stufen",
      "ein Funke, der zu Boden fällt"
    ],
    correctIndex: 1,
    hint: "Er bleibt liegen und macht keinen Lärm.",
    reward: "💥 Kein Blindgänger — Stufe 10 zündet!"
  },
  {
    stage: 11,
    type: "mc",
    fuseLabel: "Lunte 11",
    question: "Welcher Tag ist der 1. Januar?",
    options: ["Silvester", "Neujahr", "Heiligabend", "Advent"],
    correctIndex: 1,
    hint: "Der erste Tag des neuen Jahres.",
    reward: "🎉 Neujahr! Stufe 11 brennt!"
  },
  {
    stage: 12,
    type: "mc",
    fuseLabel: "Lunte 12 · Finale",
    question: "Was feiern wir in der Silvesternacht?",
    options: [
      "den Sommeranfang",
      "den Wechsel ins neue Jahr",
      "die Ernte",
      "den Geburtstag des Papstes"
    ],
    correctIndex: 1,
    hint: "Es geht um den Übergang von einem Jahr zum nächsten.",
    reward: "🏆 Die letzte Lunte glüht — alle Stufen gezündet!"
  }
];
