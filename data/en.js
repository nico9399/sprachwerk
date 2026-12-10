// Sprachwerk – Inhalte Englisch (Lernpfad)
// Wort: [englisch, deutsch, Beispiel EN, Beispiel DE, Bedeutung (optional, bei gleich geschriebenen Wörtern)]. grammar/extra → id in data/en-grammar.js
// core: zusätzliche Kernwörter (neben den ersten 30 Wörtern)
// Die Lektionen (units) liegen je Stufe in eigenen Dateien: data/en-a1.js bis data/en-c2.js
window.SW_LANGS = window.SW_LANGS || {};
window.SW_LANGS.en = {
  code: "en", name: "Englisch", flag: "🇬🇧", voices: { us: "en-US", uk: "en-GB" },
  units: [], // Lektionen stehen je Stufe in data/en-a1.js … data/en-c2.js
  placement: [
   {
    "lvl": "A1",
    "q": "Was heißt „das Haus“?",
    "o": [
     "house",
     "mouse",
     "horse",
     "home work"
    ],
    "a": 0
   },
   {
    "lvl": "A1",
    "q": "I ___ from Germany.",
    "o": [
     "is",
     "am",
     "are",
     "be"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was heißt „heute“?",
    "o": [
     "tomorrow",
     "yesterday",
     "today",
     "tonight"
    ],
    "a": 2
   },
   {
    "lvl": "A1",
    "q": "She ___ two brothers.",
    "o": [
     "have",
     "has",
     "having",
     "is"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was bedeutet „hungry“?",
    "o": [
     "durstig",
     "müde",
     "wütend",
     "hungrig"
    ],
    "a": 3
   },
   {
    "lvl": "A2",
    "q": "Yesterday I ___ to the cinema.",
    "o": [
     "go",
     "goes",
     "went",
     "gone"
    ],
    "a": 2
   },
   {
    "lvl": "A2",
    "q": "Was bedeutet „delivery“?",
    "o": [
     "Lieferung",
     "Rechnung",
     "Abteilung",
     "Lager"
    ],
    "a": 0
   },
   {
    "lvl": "A2",
    "q": "This car is ___ than my old one.",
    "o": [
     "more fast",
     "fastest",
     "faster",
     "most fast"
    ],
    "a": 2
   },
   {
    "lvl": "A2",
    "q": "___ you ever been to London?",
    "o": [
     "Did",
     "Have",
     "Are",
     "Do"
    ],
    "a": 1
   },
   {
    "lvl": "A2",
    "q": "Was heißt „sich Sorgen machen“?",
    "o": [
     "to wonder",
     "to worry",
     "to wander",
     "to warn"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "If it rains tomorrow, we ___ at home.",
    "o": [
     "stay",
     "will stay",
     "would stay",
     "stayed"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "I've worked here ___ 2019.",
    "o": [
     "for",
     "since",
     "from",
     "ago"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "Was bedeutet „to agree“?",
    "o": [
     "zustimmen",
     "ablehnen",
     "vereinbaren",
     "zugeben"
    ],
    "a": 0
   },
   {
    "lvl": "B1",
    "q": "The parts ___ in Germany.",
    "o": [
     "are made",
     "make",
     "are making",
     "made"
    ],
    "a": 0
   },
   {
    "lvl": "B1",
    "q": "He asked me where I ___.",
    "o": [
     "live",
     "lived",
     "am living",
     "do live"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "If I ___ more time, I would learn Spanish too.",
    "o": [
     "have",
     "had",
     "would have",
     "will have"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "Was bedeutet „reliable“?",
    "o": [
     "zuverlässig",
     "verantwortlich",
     "erleichtert",
     "verfügbar"
    ],
    "a": 0
   },
   {
    "lvl": "B2",
    "q": "I'm not used to ___ so early.",
    "o": [
     "get up",
     "getting up",
     "got up",
     "have got up"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "By the time we arrived, the film ___.",
    "o": [
     "already started",
     "has already started",
     "had already started",
     "was already start"
    ],
    "a": 2
   },
   {
    "lvl": "B2",
    "q": "Was heißt „herausfinden“?",
    "o": [
     "to figure out",
     "to give up",
     "to put off",
     "to turn down"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "Never ___ such a mess in my life.",
    "o": [
     "I have seen",
     "have I seen",
     "I saw",
     "did I saw"
    ],
    "a": 1
   },
   {
    "lvl": "C1",
    "q": "If I had taken that job, I ___ in London now.",
    "o": [
     "would live",
     "would have lived",
     "will live",
     "had lived"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "___ the report, she sent it to her boss.",
    "o": [
     "Having finished",
     "Finished",
     "Have finished",
     "To finish"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "The company is said ___ huge losses last year.",
    "o": [
     "to make",
     "making",
     "to have made",
     "that it made"
    ],
    "a": 2
   },
   {
    "lvl": "C1",
    "q": "It's high time we ___ a decision.",
    "o": [
     "make",
     "made",
     "will make",
     "have made"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was heißt „der Bahnhof“?",
    "o": [
     "station",
     "airport",
     "street",
     "shop"
    ],
    "a": 0
   },
   {
    "lvl": "A1",
    "q": "We ___ to work by bus.",
    "o": [
     "goes",
     "go",
     "going",
     "are go"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was bedeutet „cheap“?",
    "o": [
     "teuer",
     "billig",
     "schnell",
     "leer"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "___ is your name?",
    "o": [
     "Who",
     "Where",
     "What",
     "How"
    ],
    "a": 2
   },
   {
    "lvl": "A1",
    "q": "There ___ three apples on the table.",
    "o": [
     "is",
     "are",
     "be",
     "has"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was heißt „Ich habe Hunger“?",
    "o": [
     "I have hunger.",
     "I am hungry.",
     "I hungry.",
     "I do hungry."
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "He ___ like coffee.",
    "o": [
     "don't",
     "not",
     "doesn't",
     "isn't"
    ],
    "a": 2
   },
   {
    "lvl": "A1",
    "q": "Was bedeutet „Wednesday“?",
    "o": [
     "Dienstag",
     "Donnerstag",
     "Mittwoch",
     "Montag"
    ],
    "a": 2
   },
   {
    "lvl": "A1",
    "q": "This is ___ car. (my sister's)",
    "o": [
     "she",
     "her",
     "hers",
     "his"
    ],
    "a": 1
   },
   {
    "lvl": "A1",
    "q": "Was heißt „links“?",
    "o": [
     "right",
     "straight",
     "left",
     "back"
    ],
    "a": 2
   },
   {
    "lvl": "A2",
    "q": "I ___ TV when the phone rang.",
    "o": [
     "watched",
     "was watching",
     "am watching",
     "watch"
    ],
    "a": 1
   },
   {
    "lvl": "A2",
    "q": "Was bedeutet „to borrow“?",
    "o": [
     "leihen (sich ausleihen)",
     "verkaufen",
     "verlieren",
     "bezahlen"
    ],
    "a": 0
   },
   {
    "lvl": "A2",
    "q": "You ___ wear a helmet here. It's the rule.",
    "o": [
     "must",
     "can",
     "may",
     "would"
    ],
    "a": 0
   },
   {
    "lvl": "A2",
    "q": "She is the ___ person in our team.",
    "o": [
     "most tall",
     "taller",
     "tallest",
     "more tall"
    ],
    "a": 2
   },
   {
    "lvl": "A2",
    "q": "Was heißt „sich beeilen“?",
    "o": [
     "to hurry",
     "to wait",
     "to rest",
     "to worry"
    ],
    "a": 0
   },
   {
    "lvl": "A2",
    "q": "I'm going ___ my parents this weekend.",
    "o": [
     "visit",
     "to visit",
     "visiting",
     "visited"
    ],
    "a": 1
   },
   {
    "lvl": "A2",
    "q": "How ___ money do you need?",
    "o": [
     "many",
     "much",
     "lot",
     "more"
    ],
    "a": 1
   },
   {
    "lvl": "A2",
    "q": "Was bedeutet „appointment“?",
    "o": [
     "Bewerbung",
     "Termin",
     "Wohnung",
     "Ausflug"
    ],
    "a": 1
   },
   {
    "lvl": "A2",
    "q": "We didn't go out ___ it was raining.",
    "o": [
     "but",
     "so",
     "because",
     "although"
    ],
    "a": 2
   },
   {
    "lvl": "A2",
    "q": "I've ___ finished my work.",
    "o": [
     "yet",
     "already",
     "ever",
     "still"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "You ___ have called me – I was worried!",
    "o": [
     "should",
     "must",
     "would",
     "can"
    ],
    "a": 0
   },
   {
    "lvl": "B1",
    "q": "Was bedeutet „to complain“?",
    "o": [
     "sich beschweren",
     "vergleichen",
     "erklären",
     "versprechen"
    ],
    "a": 0
   },
   {
    "lvl": "B1",
    "q": "The man ___ lives next door is a mechanic.",
    "o": [
     "which",
     "who",
     "whose",
     "what"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "I've been waiting ___ two hours.",
    "o": [
     "since",
     "for",
     "during",
     "ago"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "Was heißt „Erfahrung“?",
    "o": [
     "experiment",
     "experience",
     "expectation",
     "expense"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "She told me she ___ tired.",
    "o": [
     "is",
     "was",
     "be",
     "has"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "I'm looking forward ___ you.",
    "o": [
     "to see",
     "seeing",
     "to seeing",
     "see"
    ],
    "a": 2
   },
   {
    "lvl": "B1",
    "q": "Was bedeutet „to postpone“?",
    "o": [
     "absagen",
     "verschieben",
     "vorbereiten",
     "bestätigen"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "The machine needs ___.",
    "o": [
     "to repair",
     "repairing",
     "repair",
     "repaired"
    ],
    "a": 1
   },
   {
    "lvl": "B1",
    "q": "Unless you hurry, you ___ the bus.",
    "o": [
     "miss",
     "will miss",
     "would miss",
     "missed"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "I wish I ___ that. It was a mistake.",
    "o": [
     "didn't say",
     "hadn't said",
     "wouldn't say",
     "haven't said"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "Was bedeutet „to tackle a problem“?",
    "o": [
     "ein Problem angehen",
     "ein Problem verursachen",
     "ein Problem verschweigen",
     "ein Problem verschieben"
    ],
    "a": 0
   },
   {
    "lvl": "B2",
    "q": "She ___ have left already – her coat is gone.",
    "o": [
     "must",
     "can't",
     "should",
     "would"
    ],
    "a": 0
   },
   {
    "lvl": "B2",
    "q": "___ being tired, he finished the shift.",
    "o": [
     "Although",
     "Despite",
     "However",
     "Even"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "Was heißt „Voraussetzung“?",
    "o": [
     "requirement",
     "requisition",
     "reservation",
     "recommendation"
    ],
    "a": 0
   },
   {
    "lvl": "B2",
    "q": "I had my car ___ yesterday.",
    "o": [
     "repair",
     "repaired",
     "repairing",
     "to repair"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "Was bedeutet „to be aware of sth“?",
    "o": [
     "sich einer Sache bewusst sein",
     "auf etw. warten",
     "etw. vermeiden",
     "etw. vergessen"
    ],
    "a": 0
   },
   {
    "lvl": "B2",
    "q": "By next year, I ___ here for ten years.",
    "o": [
     "will work",
     "will have worked",
     "have worked",
     "am working"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "He denied ___ the money.",
    "o": [
     "to take",
     "taking",
     "take",
     "took"
    ],
    "a": 1
   },
   {
    "lvl": "B2",
    "q": "The more you practise, ___ you get.",
    "o": [
     "the better",
     "better",
     "the best",
     "more better"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "Not only ___ late, but he also forgot the documents.",
    "o": [
     "he was",
     "was he",
     "he is",
     "did he was"
    ],
    "a": 1
   },
   {
    "lvl": "C1",
    "q": "Was bedeutet „to undermine“?",
    "o": [
     "untergraben",
     "unterstützen",
     "unterschätzen",
     "unterbrechen"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "It was the noise ___ kept me awake.",
    "o": [
     "what",
     "that",
     "which it",
     "who"
    ],
    "a": 1
   },
   {
    "lvl": "C1",
    "q": "___ you need any help, just call me.",
    "o": [
     "Should",
     "Would",
     "Unless",
     "Had"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "Was heißt „sich nicht festlegen“?",
    "o": [
     "to sit on the fence",
     "to cut corners",
     "to break the ice",
     "to call the shots"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "I'd rather you ___ smoke in the car.",
    "o": [
     "don't",
     "didn't",
     "won't",
     "not"
    ],
    "a": 1
   },
   {
    "lvl": "C1",
    "q": "Was bedeutet „albeit“?",
    "o": [
     "wenn auch",
     "deshalb",
     "außerdem",
     "stattdessen"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "Had I known about the delay, I ___ earlier.",
    "o": [
     "would leave",
     "would have left",
     "had left",
     "will leave"
    ],
    "a": 1
   },
   {
    "lvl": "C1",
    "q": "Was bedeutet „to be at the end of one's tether“?",
    "o": [
     "am Ende seiner Kräfte sein",
     "am Ziel sein",
     "pleite sein",
     "fertig mit der Arbeit sein"
    ],
    "a": 0
   },
   {
    "lvl": "C1",
    "q": "Little ___ that the decision would change everything.",
    "o": [
     "we knew",
     "did we know",
     "we did know",
     "knew we"
    ],
    "a": 1
   },
   {
    "lvl": "C2",
    "q": "It is vital that every employee ___ the safety course.",
    "o": [
     "completes",
     "complete",
     "will complete",
     "completed"
    ],
    "a": 1
   },
   {
    "lvl": "C2",
    "q": "___ it not for her quick reaction, the machine would have been damaged.",
    "o": [
     "Were",
     "Had",
     "If",
     "Was"
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "Welche Formulierung ist am formellsten?",
    "o": [
     "We wanna know more.",
     "Could you tell us more?",
     "We would be grateful for further information.",
     "Tell us more, please."
    ],
    "a": 2
   },
   {
    "lvl": "C2",
    "q": "Was bedeutet „to strike a balance“?",
    "o": [
     "einen Ausgleich finden",
     "streiken",
     "die Waage halten müssen",
     "zuschlagen"
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "– I don't really like horror films. – ___",
    "o": [
     "So do I.",
     "Neither do I.",
     "Neither I do.",
     "So don't I."
    ],
    "a": 1
   },
   {
    "lvl": "C2",
    "q": "The results ___ that the new method is more effective. (vorsichtig formuliert)",
    "o": [
     "prove",
     "suggest",
     "are proving",
     "show definitely"
    ],
    "a": 1
   },
   {
    "lvl": "C2",
    "q": "Was bedeutet „economical with the truth“?",
    "o": [
     "nicht ganz ehrlich",
     "sparsam",
     "sehr genau",
     "wirtschaftlich"
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "We have to ___ a decision before the end of the month.",
    "o": [
     "do",
     "take part",
     "make",
     "give"
    ],
    "a": 2
   },
   {
    "lvl": "C2",
    "q": "The ___ of the new system caused some initial problems.",
    "o": [
     "implement",
     "implementing",
     "implementation",
     "implemented"
    ],
    "a": 2
   },
   {
    "lvl": "C2",
    "q": "Was bedeutet „to call someone's bluff“?",
    "o": [
     "jds. Bluff auffliegen lassen",
     "jdn. anrufen",
     "jdn. täuschen",
     "jdn. beschimpfen"
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "The fans were ___ disappointed by the result.",
    "o": [
     "strongly",
     "bitterly",
     "heavily",
     "highly"
    ],
    "a": 1
   },
   {
    "lvl": "C2",
    "q": "– Is the shipment delayed? – I'm afraid ___.",
    "o": [
     "yes",
     "it",
     "so",
     "that"
    ],
    "a": 2
   },
   {
    "lvl": "C2",
    "q": "Was ist mit „That's not exactly cheap“ gemeint?",
    "o": [
     "Das ist ziemlich teuer.",
     "Das ist genau richtig.",
     "Das ist billig.",
     "Das ist nicht genau."
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "Be that as it ___, we need to find a solution.",
    "o": [
     "may",
     "will",
     "is",
     "might be"
    ],
    "a": 0
   },
   {
    "lvl": "C2",
    "q": "Was bedeutet „ubiquitous“?",
    "o": [
     "allgegenwärtig",
     "einzigartig",
     "unklar",
     "überflüssig"
    ],
    "a": 0
   }
  ]
};
