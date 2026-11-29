window.LESSON = {
  "code": "A1S5M1",
  "title": "Équations ax + b = c et répartition des barreaux",
  "objectives": [
    "Modéliser une répartition avec n + 1 jours libres.",
    "Résoudre une équation en effectuant la même opération des deux côtés.",
    "Vérifier une solution et distinguer jour libre, entraxe et cote de premier axe."
  ],
  "prerequisites": "Opérations ; divisions ; unités mm et m ; lecture de cotes.",
  "badges": [
    "Balance maîtrisée",
    "Traçage méthodique",
    "Calepinage expert"
  ],
  "notes": [
    "Les 11 exercices du dossier (5 + 4 + 2) et son évaluation sur 10 sont repris. Corrigés calculés pour l’application, à relire par la formatrice.",
    "Jour libre e = distance entre faces. Entraxe E = distance entre axes ; pour des barreaux de largeur identique b, E = e + b. Le titre du dossier confond ces deux notions : l’application les distingue.",
    "Le seuil de 110 mm est une donnée de contrôle des exercices. Un résultat e ≤ 110 ne valide pas à lui seul un garde-corps, une grille de fenêtre ou un ouvrage ERP. La version NF P01-012 de novembre 2024 est signalée par AFNOR comme en vigueur ; son texte complet et les conditions de l’ouvrage ne sont pas analysés ici. Les anciens intitulés « conforme à la réglementation » sont donc remplacés par « respecte le critère de jour donné ».",
    "Exercice 3.1 : n minimal = plafond((2480 − 110)/(110 + 16)) = 19 ; e = 108,8 mm ; E = 124,8 mm. Repère au centre du premier barreau : e + d/2 = 116,8 mm depuis la face intérieure gauche. Axe k : 116,8 + (k − 1) × 124,8 mm ; axe 19 = 2363,2 mm.",
    "Exercice 3.2 : le bénéfice du modèle ne comprend que les coûts donnés. Ne pas le présenter comme un bénéfice net comptable. Objectif ≥ 1800 implique x ≤ 5000/85 ≈ 58,823529 m ; 58,82 m respecte la borne, 58,83 m la dépasse. Si la longueur doit être entière, 58 m maximum.",
    "Pour le modèle de barreaudage, tous les jours, y compris aux deux extrémités, sont égaux ; largeur intérieure et largeurs des barreaux sont exactes dans le modèle. Les tolérances de fabrication ne sont pas simulées.",
    "Évaluation : 8 points de contrôles fermés automatiques et 2 points de justification à apprécier par la formatrice ; total sur 10. Les écritures et étapes au brouillon restent à relire. La comparaison à un modèle n’attribue pas les points de rédaction."
  ],
  "discovery": [
    {
      "title": "Répartir onze barreaux à Sainte-Clotilde",
      "context": "Métal Réunion Océan Indien prépare un panneau de largeur intérieure L = 1 420 mm. Il contient 11 barreaux de largeur 20 mm. Tous les jours libres e sont identiques, y compris entre les barreaux extrêmes et le cadre. Le contrôle mathématique du dossier utilise e ≤ 110 mm ; il ne constitue pas une validation complète de l’ouvrage.",
      "questions": [
        {
          "label": "Nombre de jours libres n + 1",
          "type": "number",
          "answer": 12,
          "unit": "jours"
        },
        {
          "label": "Largeur totale des barreaux",
          "type": "number",
          "answer": 220,
          "unit": "mm"
        },
        {
          "label": "Équation du panneau",
          "type": "choice",
          "options": [
            "11e + 220 = 1420",
            "12e + 220 = 1420",
            "12e + 20 = 1420"
          ],
          "answer": 1
        },
        {
          "label": "Après soustraction : 12e =",
          "type": "number",
          "answer": 1200,
          "unit": "mm"
        },
        {
          "label": "Solution e = 1200 / 12",
          "type": "number",
          "answer": 100,
          "unit": "mm"
        },
        {
          "label": "Le jour satisfait-il le seuil donné de 110 mm ?",
          "type": "choice",
          "options": [
            "Oui, 100 ≤ 110",
            "Non, 100 > 110"
          ],
          "answer": 0
        },
        {
          "label": "Entraxe E = e + 20",
          "type": "number",
          "answer": 120,
          "unit": "mm"
        },
        {
          "label": "Vérification : 12 × 100 + 220",
          "type": "number",
          "answer": 1420,
          "unit": "mm"
        }
      ],
      "correction": "11 barreaux créent 12 jours. Ils occupent 220 mm. 12e + 220 = 1420 ; soustraire 220 des deux côtés : 12e = 1200 ; diviser par 12 : e = 100 mm. Vérification : 1420 mm. Le seuil de l’exercice est respecté ; E = 120 mm. Le jour et l’entraxe ne sont pas égaux.",
      "guidance": [
        {
          "title": "Découper la largeur du panneau",
          "text": "Avec un jour contre chaque montant, n barreaux créent n + 1 jours. Ne pas confondre b (largeur d’un barreau) avec la constante de l’équation.",
          "formula": "11 barreaux → 12 jours\nLargeur acier = 11 × 20 = 220 mm\n12e + 220 = 1 420"
        },
        {
          "title": "Garder l’équilibre de la balance",
          "text": "Effectuer la même opération sur les deux membres, puis remplacer la solution pour vérifier.",
          "formula": "12e = 1 420 − 220\ne = (1 420 − 220) / 12\nEntraxe E = e + b"
        }
      ],
      "figure": "bars"
    }
  ],
  "course": [
    [
      "Équation et inconnue",
      "Une équation ax + b = c contient une inconnue x. Les nombres a, b, c sont donnés ; a ≠ 0. Une solution rend l’égalité vraie."
    ],
    [
      "Principe de la balance",
      "Ajouter ou soustraire le même nombre aux deux membres conserve l’égalité. Multiplier ou diviser les deux membres par un même nombre non nul la conserve aussi. ax + b = c devient ax = c − b, puis x = (c − b)/a."
    ],
    [
      "Quatre étapes",
      "1. Isoler le terme en x en retranchant b. 2. Diviser les deux membres par a. 3. Calculer le quotient. 4. Remplacer x dans l’équation initiale et vérifier que le membre de gauche vaut c. Pour ax − 20 = c, retrancher b = −20 revient à ajouter 20."
    ],
    [
      "Barreaux et jours",
      "Dans le modèle : (n + 1)e + n × b = L. Donc e = (L − nb)/(n + 1). Entraxe : E = e + b. Premier axe depuis la face intérieure du montant : e + b/2. Ne pas confondre un axe et une face."
    ],
    [
      "Seuil et portée du calcul",
      "Le seuil de 110 mm est la donnée du problème. Comparer le jour e, pas l’entraxe E, à ce seuil. Ce contrôle isolé ne démontre pas la conformité générale d’un garde-corps, d’un ouvrage ERP ou d’une grille de fenêtre."
    ],
    [
      "Vérification et arrondis",
      "Exprimer les cotes en mm. Conserver les valeurs exactes jusqu’au résultat demandé. Pour un nombre minimal de barreaux, arrondir à l’entier supérieur ; pour une longueur maximale admissible, ne pas arrondir vers le haut au-delà de la borne."
    ]
  ],
  "levels": [
    [
      {
        "title": "1.1 · Résoudre pas à pas",
        "context": "Détailler la soustraction ou l’addition, puis la division.",
        "questions": [
          {
            "label": "4x + 15 = 35 : 4x =",
            "type": "number",
            "answer": 20,
            "unit": ""
          },
          {
            "label": "Première solution x",
            "type": "number",
            "answer": 5,
            "unit": ""
          },
          {
            "label": "6x + 80 = 260 : 6x =",
            "type": "number",
            "answer": 180,
            "unit": ""
          },
          {
            "label": "Deuxième solution x",
            "type": "number",
            "answer": 30,
            "unit": ""
          },
          {
            "label": "5x − 20 = 80 : 5x =",
            "type": "number",
            "answer": 100,
            "unit": ""
          },
          {
            "label": "Troisième solution x",
            "type": "number",
            "answer": 20,
            "unit": ""
          }
        ],
        "correction": "4x = 20 → x = 5 ; 6x = 180 → x = 30 ; 5x = 100 → x = 20. Remplacer chaque x pour vérifier."
      },
      {
        "title": "1.2 · Équations autonomes",
        "context": "Résoudre puis vérifier les quatre égalités au brouillon.",
        "questions": [
          {
            "label": "8x + 50 = 210 : x",
            "type": "number",
            "answer": 20,
            "unit": ""
          },
          {
            "label": "3x + 120 = 450 : x",
            "type": "number",
            "answer": 110,
            "unit": ""
          },
          {
            "label": "10x − 45 = 155 : x",
            "type": "number",
            "answer": 20,
            "unit": ""
          },
          {
            "label": "2x + 75 = 135 : x",
            "type": "number",
            "answer": 30,
            "unit": ""
          }
        ],
        "correction": "x = (210 − 50)/8 = 20 ; x = (450 − 120)/3 = 110 ; x = (155 + 45)/10 = 20 ; x = (135 − 75)/2 = 30."
      },
      {
        "title": "1.3 · Quatre barreaux dans 650 mm",
        "context": "4 barreaux de 15 mm créent 5 jours égaux dans une largeur intérieure de 650 mm.",
        "questions": [
          {
            "label": "Largeur cumulée des barreaux",
            "type": "number",
            "answer": 60,
            "unit": "mm"
          },
          {
            "label": "Équation",
            "type": "choice",
            "options": [
              "5x + 60 = 650",
              "4x + 15 = 650",
              "5x + 15 = 650"
            ],
            "answer": 0
          },
          {
            "label": "Jour libre x",
            "type": "number",
            "answer": 118,
            "unit": "mm"
          }
        ],
        "correction": "4 × 15 = 60 ; 5x + 60 = 650 ; 5x = 590 ; x = 118 mm. Cette réponse mathématique dépasse le seuil de 110 mm des autres situations."
      },
      {
        "title": "1.4 · Facture de cornières",
        "context": "6 cornières identiques, livraison fixe 35 €, total 215 € TTC. Tous les montants sont traités sur la même base TTC dans ce modèle.",
        "questions": [
          {
            "label": "Équation du prix unitaire",
            "type": "choice",
            "options": [
              "6x + 35 = 215",
              "35x + 6 = 215",
              "6x = 215"
            ],
            "answer": 0
          },
          {
            "label": "Prix d’une cornière",
            "type": "number",
            "answer": 30,
            "unit": "€ TTC"
          }
        ],
        "correction": "6x = 215 − 35 = 180 ; x = 30 € TTC. Vérification : 6 × 30 + 35 = 215."
      },
      {
        "title": "1.5 · Cinq montants dans une barre",
        "context": "Barre 6 000 mm, 5 montants identiques et chute de 750 mm. Traits de scie négligés, comme dans le dossier.",
        "questions": [
          {
            "label": "Équation",
            "type": "choice",
            "options": [
              "5L + 750 = 6000",
              "750L + 5 = 6000",
              "5L = 6000"
            ],
            "answer": 0
          },
          {
            "label": "Longueur d’un montant",
            "type": "number",
            "answer": 1050,
            "unit": "mm"
          }
        ],
        "correction": "5L = 5250 ; L = 1050 mm. 5 × 1050 + 750 = 6000."
      }
    ],
    [
      {
        "title": "2.1 · Panneau de varangue à Sainte-Marie",
        "context": "L = 1850 mm ; 14 barreaux de 25 mm ; jours égaux aux extrémités. Contrôle demandé : jour ≤ 110 mm.",
        "questions": [
          {
            "label": "Nombre de jours",
            "type": "number",
            "answer": 15,
            "unit": ""
          },
          {
            "label": "Équation",
            "type": "choice",
            "options": [
              "15e + 350 = 1850",
              "14e + 350 = 1850",
              "15e + 25 = 1850"
            ],
            "answer": 0
          },
          {
            "label": "Jour e",
            "type": "number",
            "answer": 100,
            "unit": "mm"
          },
          {
            "label": "Critère de jour respecté ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Entraxe E",
            "type": "number",
            "answer": 125,
            "unit": "mm"
          }
        ],
        "correction": "15e + 350 = 1850 ; 15e = 1500 ; e = 100 mm ≤ 110. E = 100 + 25 = 125 mm. Seul le critère donné est vérifié."
      },
      {
        "title": "2.2 · Masse d’acier du portail",
        "context": "Ossature fixe 65 kg, barreaux de masse linéique 3,5 kg/m, total 177 kg. Chaque barreau mesure 1,60 m.",
        "questions": [
          {
            "label": "Équation du métré L",
            "type": "choice",
            "options": [
              "3,5L + 65 = 177",
              "65L + 3,5 = 177",
              "3,5L = 177"
            ],
            "answer": 0
          },
          {
            "label": "Métré total L",
            "type": "number",
            "answer": 32,
            "unit": "m"
          },
          {
            "label": "Nombre de barreaux de 1,60 m",
            "type": "number",
            "answer": 20,
            "unit": "barreaux"
          }
        ],
        "correction": "3,5L = 112 ; L = 32 m ; 32/1,60 = 20 barreaux."
      },
      {
        "title": "2.3 · Assemblage sous platine",
        "context": "Hauteur totale 95 mm : socle 35 mm, 4 rondelles identiques d’épaisseur x, contre-écrou 20 mm. Modèle dimensionnel, sans validation de fixation.",
        "questions": [
          {
            "label": "Partie fixe 35 + 20",
            "type": "number",
            "answer": 55,
            "unit": "mm"
          },
          {
            "label": "Équation",
            "type": "choice",
            "options": [
              "4x + 55 = 95",
              "4x + 35 = 95",
              "55x + 4 = 95"
            ],
            "answer": 0
          },
          {
            "label": "Épaisseur d’une rondelle",
            "type": "number",
            "answer": 10,
            "unit": "mm"
          }
        ],
        "correction": "4x = 95 − 55 = 40 ; x = 10 mm."
      },
      {
        "title": "2.4 · Comparer 8 et 10 barreaux",
        "context": "Cadre intérieur 1200 mm, fers de largeur 12 mm. Comparer le jour calculé au seuil donné de 110 mm ; cela ne valide pas une grille de fenêtre.",
        "questions": [
          {
            "label": "Avec 8 barreaux : jour au centième",
            "type": "number",
            "answer": 122.67,
            "unit": "mm",
            "round": 2
          },
          {
            "label": "8 barreaux satisfont le seuil ?",
            "type": "choice",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Avec 10 barreaux : jour au centième",
            "type": "number",
            "answer": 98.18,
            "unit": "mm",
            "round": 2
          },
          {
            "label": "Parmi les deux choix, celui qui satisfait le seuil",
            "type": "choice",
            "options": [
              "8 barreaux",
              "10 barreaux"
            ],
            "answer": 1
          }
        ],
        "correction": "8 : 9e + 96 = 1200 → e = 1104/9 = 122,666… mm > 110. 10 : 11e + 120 = 1200 → e = 1080/11 = 98,1818… mm ≤ 110. Choisir 10 parmi ces deux propositions."
      }
    ],
    [
      {
        "title": "3.1 · Concevoir et tracer le barreaudage",
        "context": "Largeur intérieure 2480 mm, barreaux ronds de diamètre 16 mm. Utiliser le seuil de l’exercice e ≤ 110 mm et le modèle de jours tous égaux. Les cotes de traçage sont celles des AXES depuis la face intérieure gauche.",
        "questions": [
          {
            "label": "Nombre minimal de barreaux",
            "type": "number",
            "answer": 19,
            "unit": ""
          },
          {
            "label": "Équation avec ce nombre",
            "type": "choice",
            "options": [
              "20e + 304 = 2480",
              "19e + 304 = 2480",
              "20e + 16 = 2480"
            ],
            "answer": 0
          },
          {
            "label": "Jour e au dixième",
            "type": "number",
            "answer": 108.8,
            "unit": "mm",
            "round": 1
          },
          {
            "label": "Entraxe E au dixième",
            "type": "number",
            "answer": 124.8,
            "unit": "mm",
            "round": 1
          },
          {
            "label": "Premier axe depuis la face intérieure",
            "type": "number",
            "answer": 116.8,
            "unit": "mm",
            "round": 1
          },
          {
            "label": "Dernier axe (barreau 19)",
            "type": "number",
            "answer": 2363.2,
            "unit": "mm",
            "round": 1
          },
          {
            "label": "Rédiger la fiche de pointage",
            "type": "manual",
            "answer": "19 barreaux ; jour théorique 108,8 mm ; entraxe 124,8 mm. Premier axe à 116,8 mm de la face intérieure gauche. Axe k = 116,8 + (k − 1) × 124,8 mm, pour k de 1 à 19. Dernier axe à 2363,2 mm, soit 116,8 mm de la face intérieure droite. Ces cotes théoriques ne constituent pas une validation d’ouvrage ERP."
          }
        ],
        "correction": "110(n+1)+16n ≥ 2480 → 126n ≥ 2370 → n ≥ 18,8095… : 19. e = (2480 − 304)/20 = 108,8 ; E = 124,8. Premier centre = e + 8 = 116,8 ; dernier = 116,8 + 18 × 124,8 = 2363,2 mm."
      },
      {
        "title": "3.2 · Objectif de bénéfice du chantier",
        "context": "Forfait facturé 8250 € HT ; frais fixes 1450 € HT ; coût variable 85 €/m ; bénéfice visé au moins 1800 € HT dans le modèle des seuls coûts donnés.",
        "questions": [
          {
            "label": "Coût total C(x)",
            "type": "choice",
            "options": [
              "85x + 1450",
              "8250 − 85x",
              "1450x + 85"
            ],
            "answer": 0
          },
          {
            "label": "Coût total maximal autorisé",
            "type": "number",
            "answer": 6450,
            "unit": "€ HT"
          },
          {
            "label": "Budget variable maximal",
            "type": "number",
            "answer": 5000,
            "unit": "€ HT"
          },
          {
            "label": "Longueur maximale approchée au centième sans dépasser",
            "type": "number",
            "answer": 58.82,
            "unit": "m",
            "round": 2
          },
          {
            "label": "Bénéfice pour 60 m",
            "type": "number",
            "answer": 1700,
            "unit": "€ HT"
          },
          {
            "label": "L’objectif est-il atteint à 60 m ?",
            "type": "manual",
            "answer": "Non. C(60) = 85 × 60 + 1450 = 6550 € HT ; bénéfice du modèle = 8250 − 6550 = 1700 €, inférieur de 100 € à l’objectif. La borne exacte est x ≤ 5000/85 ≈ 58,823529 m. Si x doit être entier, 58 m maximum."
          }
        ],
        "correction": "8250 − (85x + 1450) ≥ 1800 → 85x ≤ 5000 → x ≤ 5000/85. À 60 m : 1700 € HT, objectif non atteint."
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation du dossier · Grille de défense · /10",
    "context": "Cadre intérieur 1140 mm, 9 barreaux de 20 mm et 10 jours égaux. Comparer le jour au seuil donné de 110 mm. Durée indicative du dossier : 15 minutes.",
    "questions": [
      {
        "label": "1 · Largeur occupée par les barreaux",
        "type": "number",
        "answer": 180,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "2 · Équation du jour e",
        "type": "choice",
        "options": [
          "10e + 180 = 1140",
          "9e + 180 = 1140",
          "10e + 20 = 1140"
        ],
        "answer": 0,
        "points": 2
      },
      {
        "label": "3a · Après soustraction : 10e =",
        "type": "number",
        "answer": 960,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "3b · Jour e",
        "type": "number",
        "answer": 96,
        "unit": "mm",
        "points": 2
      },
      {
        "label": "4 · Justifier le contrôle du critère de jour",
        "type": "manual",
        "answer": "96 mm ≤ 110 mm : le jour satisfait le seuil donné. Cette seule comparaison ne valide pas la conformité réglementaire de toute la grille.",
        "points": 2
      },
      {
        "label": "5 · Entraxe E",
        "type": "number",
        "answer": 116,
        "unit": "mm",
        "points": 2
      }
    ],
    "correction": "9 × 20 = 180 ; 10e + 180 = 1140 ; 10e = 960 ; e = 96 mm. Seuil du problème respecté. Entraxe = 96 + 20 = 116 mm."
  }
};
