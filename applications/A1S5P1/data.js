window.LESSON = {
  "code": "A1S5P1",
  "title": "Dilution et sécurité des solutions d’atelier",
  "objectives": [
    "Calculer un facteur de dilution et le volume de solution mère.",
    "Vérifier la conservation du soluté et interpréter l’évolution du pH.",
    "Repérer les dangers, la verrerie adaptée et les limites d’un calcul d’effluents."
  ],
  "prerequisites": "Proportionnalité ; conversions mL/L ; concentration massique ou molaire ; pH et pictogrammes.",
  "badges": [
    "Dilution maîtrisée",
    "Contrôle qualité",
    "Analyse experte"
  ],
  "notes": [
    "Les 12 exercices (5 + 4 + 3) et l’évaluation sur 10 du dossier sont repris. Les simulateurs sont des modèles pédagogiques ; les calculs industriels ne constituent pas des modes opératoires réels.",
    "Veau = Vf − Vm est une estimation de modèle à volumes additifs. En verrerie jaugée, on ajuste au volume final après retour à la température d’étalonnage ; on ne suppose pas que les volumes eau/acide sont exactement additifs.",
    "La règle acide dans l’eau est conservée. Pour une dilution exothermique, la préparation et son refroidissement précèdent l’ajustement final en fiole selon le protocole validé ; on ne recommande pas de diluer directement un acide commercial concentré dans une fiole jaugée.",
    "EPI et équipements sont déterminés par l’évaluation des risques et la FDS du produit : gants chimiquement compatibles, protection oculaire contre les projections, vêtements adaptés. Une visière ne remplace pas à elle seule des lunettes adaptées. « Nitrile » seul ne garantit pas la résistance de tout gant à tout acide ; la ventilation/captation est une protection collective.",
    "Le produit réel et sa classification ne sont pas déduits de sa seule concentration. SGH07 (point d’exclamation) ne doit pas être confondu avec SGH08 (danger grave pour la santé). Les pictogrammes fournis antérieurement par Rachel sont réutilisés sans redessin.",
    "Exercice 2.4 : la demande de 4 mentions n’est pas une liste exhaustive d’étiquetage CLP. L’activité distingue quatre familles d’informations pour apprendre à lire une étiquette, sans générer d’étiquette réglementaire pour une solution phosphorique à 10 % non caractérisée. Le produit dilué ne s’étiquette pas par copie aveugle du bidon concentré.",
    "Le pH +1 pour une dilution par 10 est l’approximation de l’acide fort idéal, loin de la neutralité et à température donnée. Elle n’est pas étendue aux acides faibles comme H3PO4 ni extrapolée au-delà de la neutralité. Neutralité à pH 7 est le repère d’eau à 25 °C.",
    "Exercice 3.1 : pourcentage massique 33 % et masse volumique 1160 g/L sont des données d’exercice ; C = 382,8 g/L, besoin de 5 L de solution mère pour 50 L finaux dans le modèle. Les 45 L d’eau sont une estimation, pas un volume initial de cuve ni une instruction opératoire.",
    "Exercice 3.3 : 40 × 0,15 = 6 mol de H3O+, équivalent théorique de 10 L de NaOH à 0,60 mol/L. Un bain usagé peut contenir des métaux et d’autres espèces. Ni ce volume, ni pH 7 n’autorisent un rejet. Pas de mode opératoire de neutralisation ou de rejet proposé ; traitement par une filière autorisée.",
    "Évaluation : contrôles numériques et choix sur 8,5 points ; justification des EPI sur 1,5 point à apprécier par la formatrice ; total sur 10. La rédaction auto-vérifiée n’est pas notée par le logiciel."
  ],
  "discovery": [
    {
      "title": "Préparer le modèle d’un bain de dérouillage",
      "context": "À Bourbon Métal & Structures au Port, l’exercice porte sur une solution mère d’acide phosphorique à 100 g/L et une solution fille de 500 mL (0,50 L) à 20 g/L. Ce sont les solutions d’exercice, pas les bidons commerciaux à 75 %. Calculer le prélèvement et vérifier la conservation de la masse. Pour une manipulation réelle, appliquer le protocole validé, la FDS et la supervision du laboratoire.",
      "questions": [
        {
          "label": "1 · Facteur F = C mère / C fille",
          "type": "number",
          "answer": 5,
          "unit": ""
        },
        {
          "label": "2a · La masse de soluté prélevée est-elle conservée lors de la dilution ?",
          "type": "choice",
          "options": [
            "Oui, sans réaction ni perte dans le modèle",
            "Non, l’ajout d’eau détruit l’acide"
          ],
          "answer": 0
        },
        {
          "label": "2b · Masse de soluté finale",
          "type": "number",
          "answer": 10,
          "unit": "g"
        },
        {
          "label": "2c · Volume mère en litres",
          "type": "number",
          "answer": 0.1,
          "unit": "L"
        },
        {
          "label": "2d · Volume mère en mL",
          "type": "number",
          "answer": 100,
          "unit": "mL"
        },
        {
          "label": "3 · Eau estimée dans le modèle additif",
          "type": "number",
          "answer": 400,
          "unit": "mL"
        },
        {
          "label": "4a · Ordre de mélange sûr dans un protocole validé",
          "type": "choice",
          "options": [
            "Ajouter l’acide à l’eau",
            "Ajouter l’eau à l’acide concentré"
          ],
          "answer": 0
        },
        {
          "label": "4b · Trois familles d’EPI et la protection collective",
          "type": "manual",
          "answer": "Protection des yeux adaptée aux projections, gants chimiquement compatibles selon FDS et vêtements de protection adaptés. Ventilation ou captation à la source selon l’évaluation des risques : c’est une protection collective, pas un EPI. Pas de pipetage à la bouche."
        }
      ],
      "correction": "F = 100/20 = 5. Masse finale = 20 × 0,50 = 10 g, égale à la masse prélevée. Vm = 10/100 = 0,10 L = 100 mL. Eau estimée : 500 − 100 = 400 mL, en modèle additif. En pratique volumétrique : ajuster au volume final après refroidissement. Ne pas utiliser le calcul comme protocole pour un bidon concentré.",
      "guidance": [
        {
          "title": "Conservation du soluté",
          "text": "Utiliser des concentrations de même nature et dans la même unité. Pour m = C × V avec C en g/L, prendre V en litres.",
          "formula": "m = C × V\nC mère × V mère = C fille × V fille\n20 g/L × 0,50 L = 10 g"
        },
        {
          "title": "Facteur et volume de prélèvement",
          "text": "La solution fille est moins concentrée. Le facteur de dilution est sans unité et supérieur à 1 pour une dilution effective.",
          "formula": "F = C mère / C fille = V fille / V mère\nV mère = V fille / F\nEau estimée ≈ V fille − V mère"
        },
        {
          "title": "Précision et sécurité",
          "text": "Dans le protocole validé : acide ajouté à l’eau avec maîtrise de l’échauffement ; retour à la température d’étalonnage avant ajustement au trait. Utiliser les EPI et la verrerie prescrits par la FDS et le laboratoire.",
          "formula": "Solution mère : 100 g/L ; V mère à calculer\nEau : pas de soluté ajouté\nSolution fille : 20 g/L ; 500 mL ; 10 g de soluté"
        }
      ]
    }
  ],
  "course": [
    [
      "Principe de dilution",
      "Diluer ajoute du solvant et réduit la concentration, sans réaction ni perte dans le modèle. La quantité de soluté dans le prélèvement est conservée : C mère × V mère = C fille × V fille. La conservation porte sur le prélèvement utilisé, pas sur tout le bidon mère."
    ],
    [
      "Facteur et unités",
      "F = C mère/C fille = V fille/V mère. F est sans unité ; F > 1 pour une dilution effective. V mère = C fille × V fille/C mère. Concentrations de même nature (g/L avec g/L, ou mol/L avec mol/L) ; volumes dans la même unité. Pour une masse ou une quantité de matière, convertir les volumes en L."
    ],
    [
      "Volume final et eau",
      "V eau ≈ V fille − V mère dans le modèle additif. En pratique, la verrerie jaugée sert à obtenir un volume final : compléter au trait après retour à la température d’étalonnage. Un calcul de différence ne garantit pas l’additivité réelle des volumes."
    ],
    [
      "Précision en laboratoire",
      "Pipette jaugée du volume requis avec propipette pour le prélèvement ; fiole jaugée du volume final pour l’ajustement ; autres matériels selon le protocole (bécher de travail, thermomètre…). Pas de pipetage à la bouche. Le bécher gradué ne remplace pas une fiole jaugée pour un volume précis."
    ],
    [
      "pH et dilution",
      "À 25 °C, une dilution acide idéale rapproche le pH de 7 par valeurs inférieures ; une base idéale se rapproche de 7 par valeurs supérieures. Pour un acide fort suffisamment éloigné de la neutralité, une dilution par 10 augmente approximativement le pH de 1. L’eau et les activités limitent ce modèle ; l’acide phosphorique n’est pas un acide fort."
    ],
    [
      "Prévention : ordre et équipements",
      "La dilution d’un acide peut échauffer fortement. Ajouter l’acide à l’eau selon le protocole validé, avec maîtrise de l’échauffement ; jamais l’inverse pour un acide concentré. Les EPI compatibles et la captation sont définis par la FDS et l’évaluation des risques. Une visière seule ne remplace pas les lunettes prescrites."
    ],
    [
      "Étiquette et FDS",
      "Lire l’identification du produit, les pictogrammes, la mention d’avertissement, les mentions de danger et les conseils de prudence, ainsi que les autres informations applicables. La FDS complète l’étiquette. Un récipient alimentaire est inadapté au transvasement d’un produit chimique. L’étiquette d’une dilution dépend de sa classification réelle."
    ],
    [
      "Effluents : limite du calcul",
      "Une neutralisation stœchiométrique calcule une équivalence dans un modèle. Un bain usagé reste susceptible de contenir des polluants, même à pH proche de 7. Le calcul ne fournit ni autorisation de rejet ni procédure de traitement."
    ]
  ],
  "levels": [
    [
      {
        "title": "1.1 · Les mots de la dilution",
        "context": "Compléter le vocabulaire du modèle aqueux.",
        "questions": [
          {
            "label": "L’eau ajoutée est le…",
            "type": "choice",
            "options": [
              "solvant",
              "soluté"
            ],
            "answer": 0
          },
          {
            "label": "Solution concentrée de départ",
            "type": "choice",
            "options": [
              "solution mère",
              "solution fille"
            ],
            "answer": 0
          },
          {
            "label": "Solution finale diluée",
            "type": "choice",
            "options": [
              "solution mère",
              "solution fille"
            ],
            "answer": 1
          },
          {
            "label": "La concentration au cours d’une dilution…",
            "type": "choice",
            "options": [
              "diminue",
              "augmente"
            ],
            "answer": 0
          },
          {
            "label": "Pour un acide dans le modèle à 25 °C, le pH…",
            "type": "choice",
            "options": [
              "augmente vers 7",
              "diminue en s’éloignant de 7"
            ],
            "answer": 0
          }
        ],
        "correction": "Solvant ; solution mère ; solution fille ; concentration diminue ; pH augmente vers la neutralité dans le modèle annoncé."
      },
      {
        "title": "1.2 · Choisir la verrerie",
        "context": "Préparer 250 mL finaux à partir de 25 mL de solution mère, selon un protocole de laboratoire validé.",
        "questions": [
          {
            "label": "Prélèvement précis",
            "type": "choice",
            "options": [
              "Pipette jaugée de 25 mL",
              "Bécher gradué de 100 mL"
            ],
            "answer": 0
          },
          {
            "label": "Utilisation de la pipette",
            "type": "choice",
            "options": [
              "Avec propipette",
              "À la bouche"
            ],
            "answer": 0
          },
          {
            "label": "Volume final précis",
            "type": "choice",
            "options": [
              "Fiole jaugée de 250 mL",
              "Bécher de 100 mL"
            ],
            "answer": 0
          },
          {
            "label": "Les autres matériels sont-ils toujours inutiles ?",
            "type": "manual",
            "answer": "Non. Bécher de travail, thermomètre ou autres matériels peuvent être nécessaires selon le protocole, notamment pour maîtriser la température. Ils ne remplacent pas le couple pipette jaugée / fiole jaugée pour les volumes précis."
          }
        ],
        "correction": "Pipette jaugée de 25 mL + propipette et fiole jaugée de 250 mL. Le protocole détermine les matériels complémentaires."
      },
      {
        "title": "1.3 · Pictogrammes et sécurité",
        "context": "Le bidon de la situation porte SGH05 (corrosion) et SGH07 (point d’exclamation). Identifier les risques à partir de l’étiquette et de la FDS réelles ; ne pas déduire une classification complète du seul dessin.",
        "questions": [
          {
            "label": "Deux risques associés à la situation",
            "type": "manual",
            "answer": "Atteintes graves de la peau ou des yeux par projection corrosive ; irritation des voies respiratoires par vapeurs ou aérosols selon le produit et ses mentions de danger. Les pictogrammes ne remplacent pas la lecture des mentions."
          },
          {
            "label": "Règle de mélange",
            "type": "choice",
            "options": [
              "Acide ajouté à l’eau selon le protocole",
              "Eau versée sur l’acide concentré"
            ],
            "answer": 0
          },
          {
            "label": "Le point d’exclamation SGH07 est-il SGH08 « danger grave pour la santé » ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          }
        ],
        "correction": "Corrosion et effets irritants selon les mentions du bidon. SGH07 et SGH08 sont distincts. Pour le mélange acide concentré/eau : acide dans l’eau, dans un protocole maîtrisé.",
        "figure": "sgh"
      },
      {
        "title": "1.4 · Facteur de dilution guidé",
        "context": "C mère = 120 g/L ; C fille = 30 g/L ; V fille = 200 mL.",
        "questions": [
          {
            "label": "Facteur F",
            "type": "number",
            "answer": 4,
            "unit": ""
          },
          {
            "label": "Volume mère",
            "type": "number",
            "answer": 50,
            "unit": "mL"
          }
        ],
        "correction": "F = 120/30 = 4 ; Vm = 200/4 = 50 mL."
      },
      {
        "title": "1.5 · Estimation de l’eau",
        "context": "Volume final 1000 mL, prélèvement mère 150 mL. Calcul dans l’hypothèse de volumes additifs ; en pratique ajuster au volume final.",
        "questions": [
          {
            "label": "Eau estimée",
            "type": "number",
            "answer": 850,
            "unit": "mL"
          }
        ],
        "correction": "1000 − 150 = 850 mL estimés. La préparation réelle se complète au volume final suivant le protocole, après retour à la température appropriée."
      }
    ],
    [
      {
        "title": "2.1 · Bain chlorhydrique : calcul de dilution",
        "context": "Exercice numérique : C mère = 2,0 mol/L ; C fille = 0,25 mol/L ; volume final 2,0 L. Ce calcul n’est pas un mode opératoire de décapage.",
        "questions": [
          {
            "label": "Facteur F",
            "type": "number",
            "answer": 8,
            "unit": ""
          },
          {
            "label": "Volume mère en L",
            "type": "number",
            "answer": 0.25,
            "unit": "L"
          },
          {
            "label": "Volume mère en mL",
            "type": "number",
            "answer": 250,
            "unit": "mL"
          },
          {
            "label": "Eau estimée dans le modèle",
            "type": "number",
            "answer": 1.75,
            "unit": "L"
          }
        ],
        "correction": "F = 8 ; Vm = 2/8 = 0,25 L = 250 mL ; eau estimée 1,75 L. Ajustement réel au volume final selon protocole."
      },
      {
        "title": "2.2 · Deux dilutions et pH",
        "context": "Acide fort idéal, pH initial 0,5 ; modèle approché +1 unité par dilution par 10, loin de la neutralité.",
        "questions": [
          {
            "label": "pH après le premier facteur 10",
            "type": "number",
            "answer": 1.5,
            "unit": ""
          },
          {
            "label": "pH après le facteur total 100",
            "type": "number",
            "answer": 2.5,
            "unit": ""
          },
          {
            "label": "Volume final si 10 mL sont dilués par 100",
            "type": "number",
            "answer": 1000,
            "unit": "mL"
          }
        ],
        "correction": "pH ≈ 1,5 puis 2,5. V final = 10 × 100 = 1000 mL. Ne pas étendre ce modèle à l’acide phosphorique ni à toute dilution proche de pH 7."
      },
      {
        "title": "2.3 · Erreur de prélèvement",
        "context": "Objectif : 500 mL à 15 g/L depuis 75 g/L. L’apprenti prélève 150 mL puis complète au volume final de 500 mL. Tolérance de concentration : 14 à 16 g/L.",
        "questions": [
          {
            "label": "Volume mère théorique correct",
            "type": "number",
            "answer": 100,
            "unit": "mL"
          },
          {
            "label": "Concentration réellement obtenue",
            "type": "number",
            "answer": 22.5,
            "unit": "g/L"
          },
          {
            "label": "Le bain respecte-t-il 15 ± 1 g/L ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Comment interpréter cette erreur ?",
            "type": "manual",
            "answer": "Le bain à 22,5 g/L est hors spécification. Il peut modifier l’attaque du métal et les conditions de travail ; ne pas utiliser ni corriger par improvisation. Signaler l’écart et appliquer la procédure de l’atelier. Le degré exact d’attaque d’une tôle ne se déduit pas de cette seule concentration."
          }
        ],
        "correction": "Vm = 15 × 500/75 = 100 mL. C réelle = 75 × 150/500 = 22,5 g/L > 16 g/L : hors tolérance."
      },
      {
        "title": "2.4 · Lire une étiquette de dilution",
        "context": "Le dossier évoque un flacon de solution phosphorique à 10 %. Pourcentage et composition ne suffisent pas ici à établir une étiquette réglementaire réelle. L’exercice regroupe les informations en quatre familles, sans prétendre qu’une étiquette CLP ne comporte que quatre mentions.",
        "questions": [
          {
            "label": "Quatre familles d’informations à vérifier",
            "type": "manual",
            "answer": "1. Identification du produit et informations de traçabilité ou fournisseur applicables. 2. Pictogrammes et mention d’avertissement selon la classification. 3. Mentions de danger. 4. Conseils de prudence et informations supplémentaires applicables. Vérifier la classification et les exigences réelles à partir de la FDS ; ce regroupement n’est pas une liste exhaustive."
          },
          {
            "label": "Pourquoi exclure une bouteille d’eau minérale ?",
            "type": "manual",
            "answer": "Le récipient peut être confondu avec une boisson et favoriser une ingestion accidentelle. Il faut un contenant chimiquement compatible, approprié et correctement identifié selon les règles de l’atelier. Une dilution n’efface pas les dangers."
          }
        ],
        "correction": "Ne pas fabriquer une étiquette par supposition. Identifier le mélange réel, consulter la FDS et appliquer les exigences pertinentes. Pas de récipient alimentaire pour un produit chimique."
      }
    ],
    [
      {
        "title": "3.1 · Pourcentage massique et masse volumique",
        "context": "Exercice de dimensionnement uniquement : solution commerciale à 33 % en masse, masse volumique 1160 g/L ; solution finale 50 L à 38,28 g/L. Pas de procédure de cuve réelle.",
        "questions": [
          {
            "label": "Masse d’un litre de solution",
            "type": "number",
            "answer": 1160,
            "unit": "g"
          },
          {
            "label": "Concentration massique de la mère",
            "type": "number",
            "answer": 382.8,
            "unit": "g/L"
          },
          {
            "label": "Volume théorique de mère",
            "type": "number",
            "answer": 5,
            "unit": "L"
          },
          {
            "label": "Différence de volumes dans le modèle additif",
            "type": "number",
            "answer": 45,
            "unit": "L"
          },
          {
            "label": "Peut-on utiliser 45 L comme instruction de remplissage initial ?",
            "type": "manual",
            "answer": "Non. C’est une estimation de bilan volumique, pas une consigne d’introduction dans une cuve. La dilution réelle peut chauffer et les volumes ne sont pas strictement additifs ; installation, refroidissement, volume final et procédure doivent être définis et validés."
          }
        ],
        "correction": "C mère = 0,33 × 1160 = 382,8 g/L. Vm = 38,28 × 50/382,8 = 5 L. Différence théorique = 45 L, sans prescription opératoire."
      },
      {
        "title": "3.2 · Dilutions en cascade",
        "context": "C₀ = 500 g/L. Première dilution au 1/20 dans une fiole de 100 mL ; deuxième : 10 mL de la première solution portés à 100 mL. Domaine de l’appareil : concentrations strictement inférieures à 5 g/L.",
        "questions": [
          {
            "label": "Volume initial prélevé pour le facteur 20",
            "type": "number",
            "answer": 5,
            "unit": "mL"
          },
          {
            "label": "Facteur de la seconde dilution",
            "type": "number",
            "answer": 10,
            "unit": ""
          },
          {
            "label": "Facteur global",
            "type": "number",
            "answer": 200,
            "unit": ""
          },
          {
            "label": "Concentration finale",
            "type": "number",
            "answer": 2.5,
            "unit": "g/L"
          },
          {
            "label": "Dans le domaine de concentration de l’appareil ?",
            "type": "choice",
            "options": [
              "Oui, 2,5 < 5",
              "Non"
            ],
            "answer": 0
          }
        ],
        "correction": "F global = 20 × 10 = 200 ; C₂ = 500/200 = 2,5 g/L. Le critère de concentration est satisfait ; cela ne garantit pas tous les autres critères d’analyse."
      },
      {
        "title": "3.3 · Équivalence et effluents",
        "context": "Bilan stœchiométrique théorique : 40 L à 0,15 mol/L en ions H₃O⁺ ; solution de NaOH à 0,60 mol/L. Réaction modèle : H₃O⁺ + OH⁻ → 2H₂O. Un bain réel usagé contient potentiellement d’autres espèces et polluants.",
        "questions": [
          {
            "label": "Quantité de H₃O⁺ dans le modèle",
            "type": "number",
            "answer": 6,
            "unit": "mol"
          },
          {
            "label": "Volume de base équivalent théorique",
            "type": "number",
            "answer": 10,
            "unit": "L"
          },
          {
            "label": "Un pH proche de 7 autorise-t-il à rejeter un bain usagé ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Expliquer la limite du calcul",
            "type": "manual",
            "answer": "Le calcul donne seulement une équivalence de 6 mol, soit 10 L dans le modèle. Un effluent peut encore contenir des métaux et d’autres polluants. Ni ce volume ni pH 7 n’autorisent le rejet ; le traitement relève d’une procédure et d’une filière autorisées. Ce n’est pas un protocole de neutralisation."
          }
        ],
        "correction": "n = 0,15 × 40 = 6 mol ; V base = 6/0,60 = 10 L théoriques. Équivalence acide fort/base forte idéale à 25 °C : voisinage de pH 7 ; cela ne décrit pas automatiquement un bain industriel réel."
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation du dossier · Dilution et sécurité · /10",
    "context": "Préparer dans le modèle 500 mL (0,50 L) à 30 g/L à partir d’une solution mère à 150 g/L. Durée indicative : 15 minutes. Pour l’eau, donner l’estimation de différence des volumes ; en pratique ajuster au volume final selon protocole.",
    "questions": [
      {
        "label": "1 · Facteur de dilution F",
        "type": "number",
        "answer": 5,
        "unit": "",
        "points": 1.5
      },
      {
        "label": "2a · Volume mère en L",
        "type": "number",
        "answer": 0.1,
        "unit": "L",
        "points": 1.25
      },
      {
        "label": "2b · Volume mère en mL",
        "type": "number",
        "answer": 100,
        "unit": "mL",
        "points": 1.25
      },
      {
        "label": "3 · Eau estimée",
        "type": "number",
        "answer": 400,
        "unit": "mL",
        "points": 1.5
      },
      {
        "label": "4 · Couple de verrerie jaugée",
        "type": "choice",
        "options": [
          "Pipette jaugée de 100 mL + fiole jaugée de 500 mL",
          "Bécher de 100 mL + éprouvette",
          "Fiole de 100 mL + bécher de 500 mL"
        ],
        "answer": 0,
        "points": 1.5
      },
      {
        "label": "5a · Règle de mélange",
        "type": "choice",
        "options": [
          "Acide ajouté à l’eau dans un protocole validé",
          "Eau ajoutée à l’acide concentré"
        ],
        "answer": 0,
        "points": 1.5
      },
      {
        "label": "5b · Citer deux EPI adaptés",
        "type": "manual",
        "answer": "Par exemple : lunettes de protection adaptées aux projections et gants chimiquement compatibles avec le produit, choisis selon la FDS et les conditions d’usage. Des vêtements de protection adaptés sont aussi requis selon l’évaluation des risques ; une visière seule ne remplace pas les lunettes prescrites.",
        "points": 1.5
      }
    ],
    "correction": "F = 150/30 = 5 ; Vm = 0,50/5 = 0,10 L = 100 mL ; eau estimée 400 mL. Pipette jaugée et fiole jaugée adaptées (ou stratégie de prélèvements validée). Acide dans l’eau ; EPI selon FDS et évaluation des risques."
  }
};
