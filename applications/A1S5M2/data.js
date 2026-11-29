window.LESSON = {
  "code": "A1S5M2",
  "title": "Longueurs, périmètres et optimisation de découpe",
  "objectives": [
    "Calculer un contour utile en distinguant 3 et 4 côtés.",
    "Passer des cotes intérieures aux longueurs extérieures dans le modèle d’onglets donné.",
    "Construire un plan de coupe et distinguer longueurs utiles, traits de scie et chutes."
  ],
  "prerequisites": "Formules des périmètres ; conversions mm/m ; opérations ; Pythagore pour le niveau expert.",
  "badges": [
    "Contour maîtrisé",
    "Débit méthodique",
    "Optimisation experte"
  ],
  "notes": [
    "Les 10 exercices du dossier (5 + 3 + 2) et son évaluation sur 10 sont repris.",
    "Les cotes d’onglet sont traitées selon l’hypothèse du dossier : cote intérieure + 2a par profilé, mesurée sur la fibre extérieure. Ce supplément est géométrique ; il ne représente pas la matière du trait de scie. Les modes d’assemblage réels doivent préciser la référence de cote et le profil.",
    "Exercice 1.3 : π = 3,14 comme demandé ; exercice 2.1 : π = 3,1416, arc arrondi au mm. « Plein cintre » décrit ici le demi-cercle ; on ne le confond pas avec une anse de panier.",
    "Exercice 1.5 : une barre suffit exactement dans le modèle sans onglets ni traits de scie. Avec des pertes de sciage positives, elle ne suffit plus pour les 12 pièces de 500 mm. Cette limite est explicitée.",
    "Exercice 2.3 : besoin avec majoration 62,16 m ; quotient global donne 11 barres. Un plan de coupe réalisable sans traits chiffrés existe : 6 barres de 2 × 2,50 m et 4 barres de 1 × 2,50 + 4 × 1,20 m seraient impossibles. Le plan retenu est 8 barres de 2 × 2,50 m et 4 barres de 4 × 1,20 m, soit 12 barres pour des pièces entières : le quotient global 11 n’est pas suffisant. Voir l’analyse de calepinage de l’exercice.",
    "Exercice 3.1 : 8 montants de 2230 mm et 8 traverses de 1030 mm. Hypothèse de sciage : une coupe de 2 mm par pièce extraite, extrémités initiales utilisables, pas de dressage supplémentaire ; les longueurs débitées d’onglet sont déjà fournies.",
    "Plan expert : 4 barres contenant 2230 + 2230 + 1030 + 3 × 2 = 5496 mm ; une barre contenant 4 × 1030 + 4 × 2 = 4128 mm. Total 5 barres. Utile : 26080 mm ; sciage : 32 mm ; chutes restantes : 3888 mm. Chutes / stock : 12,96 %. Pertes totales incluant sciage : 3920 mm soit 13,07 %. La preuve de minimum utilise plafond(26080/6000) = 5 et ce plan réalisable.",
    "Évaluation : contrôles fermés sur 8 points automatiques et justification du plan de coupe sur 2 points à apprécier par la formatrice ; total sur 10."
  ],
  "discovery": [
    {
      "title": "Débiter le cadre de porte à Sainte-Clotilde",
      "context": "Métal Réunion Océan Indien prépare un cadre de dimensions intérieures H = 2150 mm et L = 950 mm, en cornière d’aile a = 40 mm. Cas A : deux montants et une traverse haute, sans seuil. Cas B : quatre côtés fermés. Pour le cadre fermé à onglets 45°, appliquer l’hypothèse du dossier : +2a par profilé extérieur. Les barres commerciales mesurent 6000 mm.",
      "questions": [
        {
          "label": "Cas A · Deux montants + traverse haute",
          "type": "number",
          "answer": 5250,
          "unit": "mm"
        },
        {
          "label": "Cas A · Conversion",
          "type": "number",
          "answer": 5.25,
          "unit": "m"
        },
        {
          "label": "Cas B · H + L",
          "type": "number",
          "answer": 3100,
          "unit": "mm"
        },
        {
          "label": "Cas B · Périmètre intérieur",
          "type": "number",
          "answer": 6200,
          "unit": "mm"
        },
        {
          "label": "Cas B · Conversion",
          "type": "number",
          "answer": 6.2,
          "unit": "m"
        },
        {
          "label": "Supplément géométrique 8 × 40",
          "type": "number",
          "answer": 320,
          "unit": "mm"
        },
        {
          "label": "Linéaire extérieur total du cadre fermé",
          "type": "number",
          "answer": 6520,
          "unit": "mm"
        },
        {
          "label": "Longueur extérieure d’un montant",
          "type": "number",
          "answer": 2230,
          "unit": "mm"
        },
        {
          "label": "Longueur extérieure d’une traverse",
          "type": "number",
          "answer": 1030,
          "unit": "mm"
        },
        {
          "label": "Pourquoi le linéaire extérieur est-il plus grand ?",
          "type": "manual",
          "answer": "Les longueurs sont mesurées sur une fibre extérieure décalée par rapport aux cotes intérieures ; chaque profilé gagne 2 × 40 mm dans le modèle d’onglet. Ce supplément géométrique ne doit pas être confondu avec les traits de scie."
        }
      ],
      "correction": "3 côtés : 2 × 2150 + 950 = 5250 mm = 5,25 m. 4 côtés : 2 × (2150 + 950) = 6200 mm = 6,20 m. Extérieur : 6200 + 8 × 40 = 6520 mm ; montants 2230 mm, traverses 1030 mm.",
      "guidance": [
        {
          "title": "Choisir le contour demandé",
          "text": "Le cadre ouvert ne comporte pas de traverse basse ; le cadre fermé la comprend. Ne pas utiliser le périmètre du rectangle pour le contour ouvert.",
          "formula": "3 côtés : L net3 = 2H + L\n4 côtés : P intérieur = 2(H + L)"
        },
        {
          "title": "Passer à la fibre extérieure",
          "text": "Hypothèse donnée pour un cadre fermé à 4 angles d’onglet : +a à chaque extrémité, soit 8a au total. Garder le sciage séparé.",
          "formula": "Montant extérieur = H + 2a\nTraverse extérieure = L + 2a\nDébit extérieur total = P intérieur + 8a\n1 m = 1000 mm"
        }
      ],
      "figure": "door"
    }
  ],
  "course": [
    [
      "Contour et périmètre",
      "Le périmètre est la longueur d’un contour fermé. Pour un encadrement ouvert de trois côtés, calculer uniquement 2H + L. Les dimensions et la référence intérieure/extérieure doivent être précisées."
    ],
    [
      "Formules utiles",
      "Carré : P = 4c. Rectangle : P = 2(L + l). Triangle : P = a + b + c. Cercle : P = πD = 2πR. Arc de demi-cercle : πD/2. Trapèze : P = B + b + c₁ + c₂. Ajouter un diamètre seulement s’il appartient au contour demandé."
    ],
    [
      "Conversions d’atelier",
      "1 m = 100 cm = 1000 mm ; 1 cm = 10 mm ; 1 mm = 0,001 m. Faire une somme dans une même unité. Multiplier une longueur en m par la masse linéique en kg/m pour obtenir la masse en kg."
    ],
    [
      "Onglets et références de cote",
      "Dans le modèle du dossier, une pièce à deux onglets 45° est débitée à L extérieur = L intérieur + 2a. Pour quatre pièces d’un cadre : supplément total 8a. Les pertes de sciage sont distinctes. Une coupe droite nécessite aussi de préciser quels éléments passent entre les autres."
    ],
    [
      "Calepinage et sciage",
      "Diviser le besoin global par 6000 et arrondir au supérieur donne une borne inférieure, pas toujours un plan réalisable. Répartir ensuite les pièces indivisibles sur chaque barre. Modèle expert : consommation d’une barre = somme des pièces + nombre de coupes × 2 mm."
    ],
    [
      "Chutes et taux de pertes",
      "Stock = longueur utile + matière sciée + chutes restantes. Taux de chute = chutes restantes / stock × 100. Taux de perte total = (sciage + chutes) / stock × 100. Ne pas additionner une seconde fois le supplément géométrique d’onglet si les cotes de débit sont déjà fournies."
    ]
  ],
  "levels": [
    [
      {
        "title": "1.1 · Cadre carré",
        "context": "Panneau carré de côté 450 mm, sans supplément d’assemblage dans ce calcul nominal.",
        "questions": [
          {
            "label": "Périmètre",
            "type": "number",
            "answer": 1800,
            "unit": "mm"
          },
          {
            "label": "Conversion en mètres",
            "type": "number",
            "answer": 1.8,
            "unit": "m"
          }
        ],
        "correction": "4 × 450 = 1800 mm = 1,80 m."
      },
      {
        "title": "1.2 · Châssis rectangulaire",
        "context": "Dimensions 1200 × 800 mm.",
        "questions": [
          {
            "label": "Demi-périmètre",
            "type": "number",
            "answer": 2000,
            "unit": "mm"
          },
          {
            "label": "Périmètre",
            "type": "number",
            "answer": 4000,
            "unit": "mm"
          },
          {
            "label": "Périmètre en mètres",
            "type": "number",
            "answer": 4,
            "unit": "m"
          }
        ],
        "correction": "1200 + 800 = 2000 ; 2 × 2000 = 4000 mm = 4 m."
      },
      {
        "title": "1.3 · Cerclage circulaire",
        "context": "Diamètre de référence D = 600 mm. Utiliser π = 3,14, comme dans cet exercice ; modèle de circonférence sans correction de cintrage.",
        "questions": [
          {
            "label": "Formule en fonction du diamètre",
            "type": "choice",
            "options": [
              "P = πD",
              "P = πD²",
              "P = D/π"
            ],
            "answer": 0
          },
          {
            "label": "Longueur développée au mm",
            "type": "number",
            "answer": 1884,
            "unit": "mm",
            "round": 0
          }
        ],
        "correction": "P = 3,14 × 600 = 1884 mm."
      },
      {
        "title": "1.4 · Gousset triangulaire",
        "context": "Côtés 150, 200 et 250 mm.",
        "questions": [
          {
            "label": "Périmètre",
            "type": "number",
            "answer": 600,
            "unit": "mm"
          },
          {
            "label": "En mètres",
            "type": "number",
            "answer": 0.6,
            "unit": "m"
          }
        ],
        "correction": "150 + 200 + 250 = 600 mm = 0,60 m."
      },
      {
        "title": "1.5 · Trois trappes carrées",
        "context": "Trois carrés de côté 500 mm ; modèle nominal sans supplément d’onglet ni trait de scie.",
        "questions": [
          {
            "label": "Périmètre d’une trappe",
            "type": "number",
            "answer": 2000,
            "unit": "mm"
          },
          {
            "label": "Besoin pour trois trappes",
            "type": "number",
            "answer": 6000,
            "unit": "mm"
          },
          {
            "label": "Une barre de 6000 mm suffit-elle dans ce modèle ?",
            "type": "choice",
            "options": [
              "Oui, exactement",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Préciser la limite pratique",
            "type": "manual",
            "answer": "Dans le modèle sans pertes, 12 pièces de 500 mm utilisent exactement 6000 mm. Si des traits de scie ou des surlongueurs sont nécessaires, une seule barre ne suffit plus."
          }
        ],
        "correction": "3 × 4 × 500 = 6000 mm. Suffisant seulement dans l’hypothèse de pertes nulles."
      }
    ],
    [
      {
        "title": "2.1 · Grille en plein cintre",
        "context": "D = 1000 mm ; deux montants droits de 1800 mm et seuil bas de 1000 mm. Arc en demi-cercle, π = 3,1416. Pour les réponses, utiliser l’arc arrondi au mm.",
        "questions": [
          {
            "label": "Arc supérieur au mm",
            "type": "number",
            "answer": 1571,
            "unit": "mm",
            "round": 0
          },
          {
            "label": "Contour complet avec seuil",
            "type": "number",
            "answer": 6171,
            "unit": "mm",
            "round": 0
          },
          {
            "label": "Contour en mètres",
            "type": "number",
            "answer": 6.171,
            "unit": "m",
            "round": 3
          }
        ],
        "correction": "Arc = 1570,8 ≈ 1571 mm. Total = 3600 + 1571 + 1000 = 6171 mm = 6,171 m. Avec calculs non arrondis, total 6170,8 mm.",
        "figure": "arch"
      },
      {
        "title": "2.2 · Cadre en cornière d’aile 50 mm",
        "context": "Cotes intérieures 1600 × 900 mm ; modèle d’onglet avec +2a par pièce. Masse linéique 3,77 kg/m.",
        "questions": [
          {
            "label": "Longueur extérieure d’un grand côté",
            "type": "number",
            "answer": 1700,
            "unit": "mm"
          },
          {
            "label": "Longueur extérieure d’un petit côté",
            "type": "number",
            "answer": 1000,
            "unit": "mm"
          },
          {
            "label": "Débit extérieur total",
            "type": "number",
            "answer": 5400,
            "unit": "mm"
          },
          {
            "label": "Masse au centième",
            "type": "number",
            "answer": 20.36,
            "unit": "kg",
            "round": 2
          }
        ],
        "correction": "1700 et 1000 mm. Total = 2 × (1700 + 1000) = 5400 mm = 5,4 m. Masse = 5,4 × 3,77 = 20,358 ≈ 20,36 kg."
      },
      {
        "title": "2.3 · Huit panneaux de clôture",
        "context": "Chaque panneau 2,50 × 1,20 m est entouré sur quatre côtés. Barres de 6 m, majoration globale 5 %. D’abord calculer la borne de commande par quotient ; puis vérifier les pièces entières de 2,50 et 1,20 m, sans raccord.",
        "questions": [
          {
            "label": "Périmètre d’un panneau",
            "type": "number",
            "answer": 7.4,
            "unit": "m"
          },
          {
            "label": "Linéaire pour huit panneaux",
            "type": "number",
            "answer": 59.2,
            "unit": "m"
          },
          {
            "label": "Besoin majoré de 5 %",
            "type": "number",
            "answer": 62.16,
            "unit": "m"
          },
          {
            "label": "Borne par quotient global de 6 m",
            "type": "number",
            "answer": 11,
            "unit": "barres",
            "round": 0
          },
          {
            "label": "Minimum avec pièces entières sans raccord",
            "type": "number",
            "answer": 12,
            "unit": "barres",
            "round": 0
          },
          {
            "label": "Le quotient global suffit-il à prouver le débit ?",
            "type": "manual",
            "answer": "Non : il faut répartir 16 pièces de 2,50 m et 16 pièces de 1,20 m sans raccord. 11 barres sont impossibles sans raccord. Une barre porte au plus 2 grands côtés ; avec 2 grands côtés, aucun petit ne tient ; avec 1 grand, au plus 2 petits ; sans grand, au plus 5 petits. En répartissant les 16 grands côtés dans 11 barres, on peut loger au plus 15 petits côtés. Il en faut 16. Plan réalisable en 12 barres : 8 barres avec 2 grands côtés et 4 barres avec 4 petits côtés."
          }
        ],
        "correction": "P = 7,40 m ; total = 59,20 m ; majoré = 62,16 m. Quotient : 10,36 → 11 barres, borne insuffisante pour des pièces entières. Minimum réel sans raccord : 12 barres. 8 barres de 2 × 2,50 m et 4 barres de 4 × 1,20 m fournissent exactement les 32 pièces. Ce plan tolère aussi des traits de 2 mm par pièce."
      }
    ],
    [
      {
        "title": "3.1 · Série de quatre portes : débit optimisé",
        "context": "Par porte : 2 montants de 2230 mm et 2 traverses de 1030 mm, cotes extérieures déjà données. Barres de 6000 mm ; une coupe de 2 mm par pièce extraite ; extrémités initiales utilisables, sans dressage supplémentaire.",
        "questions": [
          {
            "label": "Nombre de montants",
            "type": "number",
            "answer": 8,
            "unit": ""
          },
          {
            "label": "Nombre de traverses",
            "type": "number",
            "answer": 8,
            "unit": ""
          },
          {
            "label": "Longueur utile totale",
            "type": "number",
            "answer": 26080,
            "unit": "mm"
          },
          {
            "label": "Nombre minimal de barres",
            "type": "number",
            "answer": 5,
            "unit": "barres",
            "round": 0
          },
          {
            "label": "Proposer les combinaisons de coupe",
            "type": "manual",
            "answer": "4 barres : 2 montants + 1 traverse, consommation 2 × 2230 + 1030 + 3 × 2 = 5496 mm, chute 504 mm chacune. 1 barre : 4 traverses, consommation 4120 + 4 × 2 = 4128 mm, chute 1872 mm. Total : 8 montants et 8 traverses."
          },
          {
            "label": "Matière en traits de scie",
            "type": "number",
            "answer": 32,
            "unit": "mm"
          },
          {
            "label": "Chutes restantes totales",
            "type": "number",
            "answer": 3888,
            "unit": "mm"
          },
          {
            "label": "Taux de chute sur le stock au centième",
            "type": "number",
            "answer": 12.96,
            "unit": "%",
            "round": 2
          },
          {
            "label": "Pertes totales avec sciage au centième",
            "type": "number",
            "answer": 13.07,
            "unit": "%",
            "round": 2
          }
        ],
        "correction": "Utile = 8 × 2230 + 8 × 1030 = 26080 mm. Borne : plafond(26080/6000) = 5 ; le plan en 5 est réalisable, donc minimal. 16 coupes × 2 = 32 mm. Stock = 30000 ; chutes = 30000 − 26080 − 32 = 3888 mm. Taux 12,96 % ; pertes incluant sciage = 3920/30000 × 100 ≈ 13,07 %."
      },
      {
        "title": "3.2 · Verrière trapézoïdale",
        "context": "Trapèze isocèle : B = 3600 mm, b = 2400 mm, hauteur h = 800 mm. Calcul nominal sur les cotes données, sans supplément d’assemblage. Masse linéique 3,77 kg/m.",
        "questions": [
          {
            "label": "Décalage horizontal (B − b)/2",
            "type": "number",
            "answer": 600,
            "unit": "mm"
          },
          {
            "label": "Côté incliné c",
            "type": "number",
            "answer": 1000,
            "unit": "mm"
          },
          {
            "label": "Périmètre total",
            "type": "number",
            "answer": 8,
            "unit": "m"
          },
          {
            "label": "Masse totale",
            "type": "number",
            "answer": 30.16,
            "unit": "kg",
            "round": 2
          },
          {
            "label": "Décrire le schéma et le calcul du côté",
            "type": "manual",
            "answer": "Tracer les deux bases parallèles centrées et deux hauteurs depuis les extrémités de la petite base. Chaque triangle latéral rectangle a des côtés 600 et 800 mm : c² = 600² + 800² = 1000000, donc c = 1000 mm."
          }
        ],
        "correction": "c = √(600² + 800²) = 1000 mm. P = 3600 + 2400 + 2 × 1000 = 8000 mm = 8 m. Masse = 8 × 3,77 = 30,16 kg.",
        "figure": "trapeze"
      }
    ]
  ],
  "evaluation": {
    "title": "Évaluation du dossier · Portillon · /10",
    "context": "Dimensions intérieures H = 1950 mm et L = 850 mm ; cornières d’aile 40 mm ; quatre pièces avec onglets, hypothèse +80 mm par pièce. Barre 6000 mm. Pour la justification du débit, on peut vérifier aussi un trait de scie hypothétique de 2 mm par pièce (4 coupes). Durée indicative : 15 minutes.",
    "questions": [
      {
        "label": "1 · Périmètre du rectangle",
        "type": "choice",
        "options": [
          "P = 2(H + L)",
          "P = H × L",
          "P = H + L"
        ],
        "answer": 0,
        "points": 1
      },
      {
        "label": "2a · Périmètre intérieur",
        "type": "number",
        "answer": 5600,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "2b · En mètres",
        "type": "number",
        "answer": 5.6,
        "unit": "m",
        "points": 1
      },
      {
        "label": "3a · Longueur extérieure d’un montant",
        "type": "number",
        "answer": 2030,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "3b · Longueur extérieure d’une traverse",
        "type": "number",
        "answer": 930,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "4a · Débit extérieur total",
        "type": "number",
        "answer": 5920,
        "unit": "mm",
        "points": 1
      },
      {
        "label": "4b · En mètres",
        "type": "number",
        "answer": 5.92,
        "unit": "m",
        "points": 1
      },
      {
        "label": "5a · Une barre de 6000 mm suffit-elle dans ce modèle ?",
        "type": "choice",
        "options": [
          "Oui",
          "Non"
        ],
        "answer": 0,
        "points": 1
      },
      {
        "label": "5b · Justifier avec les pièces et la réserve de coupe",
        "type": "manual",
        "answer": "2 × 2030 + 2 × 930 = 5920 mm : une barre de 6000 mm suffit, reste nominal 80 mm. Avec 4 coupes de 2 mm dans l’hypothèse ajoutée : consommation 5928 mm, chute 72 mm. Pas de dressage supplémentaire supposé. Vérifier les références de cote et le processus réel.",
        "points": 2
      }
    ],
    "correction": "P intérieur = 5600 mm = 5,60 m. Montants 2030 mm ; traverses 930 mm. Total extérieur = 5920 mm = 5,92 m. Une barre suffit dans le modèle ; réserve nominale 80 mm, ou chute 72 mm avec les 8 mm de sciage de l’hypothèse."
  }
};
