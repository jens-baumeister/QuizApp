const questions = [
  {
    'category': 'Allgemeinwissen',
    'question': 'Welcher Planet ist der Sonne am nächsten',
    'answer_1': 'Merkur',
    'answer_2': 'Venus',
    'answer_3': 'Erde',
    'answer_4': 'Mars',
    'right_answer': 1
  },

  {
    'category': 'Allgemeinwissen',
    'question': 'In welchem Jahr fiel die Berliner Mauer?',
    'answer_1': '1987',
    'answer_2': '1989',
    'answer_3': '1991',
    'answer_4': '1993',
    'right_answer': 2
  },

  {
    'category': 'Allgemeinwissen',
    'question': 'Wie viele Kontinente gibt es nach dem gängigen Modell?',
    'answer_1': '5',
    'answer_2': '6',
    'answer_3': '7',
    'answer_4': '8',
    'right_answer': 3
  },

  {
    'category': 'Allgemeinwissen',
    'question': "Wer schrieb das Drama 'Faust'",
    'answer_1': 'Friedrich Schiller',
    'answer_2': 'Thomas Mann',
    'answer_3': 'Johann Wolfgang von Goethe',
    'answer_4': 'Heinrich Heine',
    'right_answer': 3
  },

  {
    'category': 'Allgemeinwissen',
    'question': "Welches chemische Element hat das Symbol 'Au'?",
    'answer_1': 'Silber',
    'answer_2': 'Gold',
    'answer_3': 'Kupfer',
    'answer_4': 'Argon',
    'right_answer': 2
  },

  {
    'category': 'Italienreisen',
    'question': 'Welche Stadt ist die Hauptstadt von Italien?',
    'answer_1': 'Mailand',
    'answer_2': 'Rom',
    'answer_3': 'Florenz',
    'answer_4': 'Neapel',
    'right_answer': 2
  },

  {
    'category': 'Italienreisen',
    'question': 'Welche Region ist besonders bekannt für Chianti-Wein?',
    'answer_1': 'Lombardei',
    'answer_2': 'Sizilien',
    'answer_3': 'Toskana',
    'answer_4': 'Piemont',
    'right_answer': 3
  },

  {
    'category': 'Italienreisen',
    'question': 'Welche Insel gehört zu Italien?',
    'answer_1': 'Korsika',
    'answer_2': 'Mallorca',
    'answer_3': 'Sardinien',
    'answer_4': 'Kreta',
    'right_answer': 3
  },

  {
    'category': 'Italienreisen',
    'question': 'Welches Bauwerk steht in Pisa leicht schief?',
    'answer_1': 'Der Mailänder Dom',
    'answer_2': 'Der Schiefe Turm',
    'answer_3': 'Das Kolosseum',
    'answer_4': 'Der Petersdom',
    'right_answer': 2
  },

  {
    'category': 'Italienreisen',
    'question': 'Welche Küstenregion ist für ihre farbenfrohen Dörfer bekannt?',
    'answer_1': 'Amalfiküste',
    'answer_2': 'Cinque Terre',
    'answer_3': 'Adriaküste',
    'answer_4': 'Kalabrien',
    'right_answer': 2
  },

  {
    'category': 'Camping',
    'question': 'Was ist ein Tarp beim Camping?',
    'answer_1': 'Ein Schlafsack',
    'answer_2': 'Eine mobile Dusche',
    'answer_3': 'Eine Plane als Wetterschutz',
    'answer_4': 'Ein tragbarer Wasserkocher',
    'right_answer': 3
  },

  {
    'category': 'Camping',
    'question': "Was bedeutet die Abkürzung 'WoMo'?",
    'answer_1': 'Wohnmobil',
    'answer_2': 'Wochencamping-Modul',
    'answer_3': 'Waldmobil',
    'answer_4': 'Wohnmotor',
    'right_answer': 1
  },

  {
    'category': 'Camping',
    'question': 'Welche Gasart wird beim häufig für Campingkocher verwendet?',
    'answer_1': 'Sauerstoff',
    'answer_2': 'Butan/Propan',
    'answer_3': 'Stickstoff',
    'answer_4': 'Helium',
    'right_answer': 2
  },

  {
    'category': 'Camping',
    'question': 'Was sollte man bei Lebensmitteln im Sommer besonders beachten?',
    'answer_1': 'Luftdicht Lagern',
    'answer_2': 'Vor Sonnenaufgang essen',
    'answer_3': 'Kühl lagern',
    'answer_4': 'Mit Salz bestreuen',
    'right_answer': 3
  },

  {
    'category': 'Camping',
    'question': 'Was ist ein Vorzelt?',
    'answer_1': 'Ein zusätzlicher Raum vor dem Zelt oder Wohnmobil',
    'answer_2': 'Ein Ersatzdach',
    'answer_3': 'Ein kleiner Schlafsack',
    'answer_4': 'Ein Bodenanker',
    'right_answer': 1
  },

  {
    'category': 'Psychologie',
    'question': 'Was beschreibt den Placebo-Effekt?',
    'answer_1': 'Eine Nebenwirkung von Medikamenten',
    'answer_2': 'Eine positive Wirkung ohne pharmakologisch wirksamen Stoff',
    'answer_3': 'Eine allergische Reaktion',
    'answer_4': 'Eine Gedächtnisstörung',
    'right_answer': 2
  },

  {
    'category': 'Psychologie',
    'question': 'Wer gilt als Begründer der Psychoanalyse?',
    'answer_1': 'Carl Roggers',
    'answer_2': 'B.F. Skinner',
    'answer_3': 'Sigmund Freud',
    'answer_4': 'Jean Piaget',
    'right_answer': 3
  },

  {
    'category': 'Psychologie',
    'question': 'Was ist kognitive Dissonanz?',
    'answer_1': 'Ein Zustand geistiger Entspannung',
    'answer_2': 'Ein Widerspruch zwischen Überzeugung und Verhalten',
    'answer_3': 'Ein neurologischer Reflex',
    'answer_4': 'Eine Schlafstörung',
    'right_answer': 2
  },

  {
    'category': 'Psychologie',
    'question': 'Welcher Teil des Gehirns ist stark an Emotionen beteiligt?',
    'answer_1': 'Kleinhirn',
    'answer_2': 'Hippocampus',
    'answer_3': 'Amygdala',
    'answer_4': 'Medulla oblongata',
    'right_answer': 3
  },

  {
    'category': 'Psychologie',
    'question': "Was beschreibt der Begriff 'Resilienz'?",
    'answer_1': 'Die fähigkeit, viele Informationen zu speichern',
    'answer_2': 'Die Widerstandsfähigkeit gegenüber Belanstungen',
    'answer_3': 'Eine Form der Hypnose',
    'answer_4': 'Eine Persönlichkeitsstörung',
    'right_answer': 2
  },
];