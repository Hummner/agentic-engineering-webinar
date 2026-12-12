"use strict";

/*
 * Final stage mix: 8 multiple-choice stages, 2 text stages (5, 9) and
 * 2 speed-click stages (7, 11). Stages 5, 7, 9 and 11 were converted from
 * multiple choice in Epic 2.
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
    type: "text",
    fuseLabel: "Lunte 5",
    question: "Was isst man in Italien an Silvester traditionell für Glück?",
    answers: ["Linsen", "Linsengericht", "Linsensuppe"],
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
    type: "speedclick",
    variant: "order",
    fuseLabel: "Lunte 7",
    prompt: "Bringe die sechs Raketen in die richtige Reihenfolge — von 1 bis 6.",
    targetCount: 6,
    timeLimitMs: 12000,
    hint: "Fang bei 1 an und arbeite dich nach oben.",
    reward: "🚀 Rakete für Rakete — Stufe 7 zündet!"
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
    type: "text",
    fuseLabel: "Lunte 9",
    question: "Welches Feuerwerkselement steigt zuerst in den Himmel?",
    answers: ["Rakete", "Feuerwerksrakete"],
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
    type: "speedclick",
    variant: "rapid",
    fuseLabel: "Lunte 11",
    prompt: "Klicke alle acht Funken, bevor die Zeit abläuft.",
    targetCount: 8,
    timeLimitMs: 10000,
    hint: "Klick schnell — und lass keinen Funken aus.",
    reward: "✨ Funkenregen — Stufe 11 brennt!"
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
