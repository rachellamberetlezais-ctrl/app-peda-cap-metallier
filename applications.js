// Publication facultative en heure de La Réunion, par exemple :
// publication: '2026-10-05T07:00:00+04:00'
// Sans publication, la carte reste visible. Les URL directes restent publiques.
/**
 * Catalogue central : ajouter une entrée après avoir déposé le dossier complet.
 * A = Année ; S = Semaine ; M = Mathématiques ; P = Physique-Chimie.
 * Le catalogue reste vide tant qu'aucune vraie application n'est disponible.
 * Exemple à adapter et à placer DANS le tableau (sans les marques de commentaire) :
 * {
 *   code: 'A1S3M1', annee: 1, semaine: 3, discipline: 'M', activite: 1,
 *   titre: 'Titre de votre activité',
 *   description: 'Description courte de votre activité.',
 *   lien: './applications/A1S3M1/index.html'
 * },
 */
window.APPLICATIONS = [
  {
    code: 'A1S2M1',
    publication: '2026-09-18T08:00:00+04:00',
    annee: 1,
    semaine: 2,
    discipline: 'M',
    activite: 1,
    titre: 'Statistique : fréquences & diagrammes en bâtons',
    description: 'Calculer des fréquences et représenter des données par un diagramme en bâtons à partir de situations professionnelles de métallerie.',
    lien: './applications/A1S2M1/index.html'
  },
  {
    code: 'A1S2M2',
    publication: '2026-09-25T08:00:00+04:00',
    annee: 1,
    semaine: 2,
    discipline: 'M',
    activite: 2,
    titre: 'Calculs numériques & puissances de 10',
    description: 'Utiliser les puissances de 10, la notation scientifique et les ordres de grandeur dans des situations de mesure et de contrôle en métallerie.',
    lien: './applications/A1S2M2/index.html'
  },
  {
    code: 'A1S2P1',
    publication: '2026-09-25T13:00:00+04:00',
    annee: 1,
    semaine: 2,
    discipline: 'P',
    activite: 1,
    titre: 'Sécurité en atelier & EPI',
    description: 'Identifier les équipements de protection individuelle (EPI) et leur rôle pour travailler en sécurité dans un atelier de métallerie.',
    lien: './applications/A1S2P1/index.html'
  },
  {
    "code": "A1S3M1",
    "publication": "2026-10-20T07:50:00+04:00",
    "annee": 1,
    "semaine": 3,
    "discipline": "M",
    "activite": 1,
    "titre": "Proportionnalité et masse linéique",
    "description": "Calculer des masses et des longueurs à partir de situations professionnelles de métallerie.",
    "lien": "./applications/A1S3M1/index.html"
  },
  {
    "code": "A1S3M2",
    "publication": "2026-10-23T07:50:00+04:00",
    "annee": 1,
    "semaine": 3,
    "discipline": "M",
    "activite": 2,
    "titre": "Pourcentages et gestion des chutes",
    "description": "Utiliser les pourcentages pour gérer les chutes en atelier.",
    "lien": "./applications/A1S3M2/index.html"
  },
  {
    "code": "A1S3P1",
    "publication": "2026-10-23T07:50:00+04:00",
    "annee": 1,
    "semaine": 3,
    "discipline": "P",
    "activite": 1,
    "titre": "Atomes, molécules, ions et métaux d’atelier",
    "description": "Identifier les atomes, molécules et ions dans le contexte des métaux d’atelier.",
    "lien": "./applications/A1S3P1/index.html"
  },
{
  "code": "A1S4M1",
  "annee": 1,
  "semaine": 4,
  "discipline": "M",
  "activite": 1,
  "titre": "Proportionnalité : échelles et lecture de plans",
  "description": "Manipuler une règle virtuelle, passer du plan à la cote réelle et préparer un métré de métallerie.",
  "lien": "./applications/A1S4M1/index.html",
  "publication": "2026-11-10T08:00:00+04:00"
},
{
  "code": "A1S4M2",
  "annee": 1,
  "semaine": 4,
  "discipline": "M",
  "activite": 2,
  "titre": "Équations ax = b et répartition d’atelier",
  "description": "Visualiser intervalles et barreaux, isoler une inconnue sur une balance et comparer débit idéal et trait de scie.",
  "lien": "./applications/A1S4M2/index.html",
  "publication": "2026-11-13T08:00:00+04:00"
},
{
  "code": "A1S4P1",
  "annee": 1,
  "semaine": 4,
  "discipline": "P",
  "activite": 1,
  "titre": "Solutions aqueuses & mesure du pH",
  "description": "Mesurer le pH de solutions utilisées en métallerie, distinguer acide, neutre et basique et repérer les précautions de sécurité.",
  "lien": "./applications/A1S4P1/index.html",
  "publication": "2026-11-10T13:30:00+04:00"
},
{
  "code": "A1S5M1",
  "annee": 1,
  "semaine": 5,
  "discipline": "M",
  "activite": 1,
  "titre": "Équations ax + b = c et répartition des barreaux",
  "description": "Modéliser une répartition avec n + 1 jours libres.",
  "lien": "./applications/A1S5M1/index.html",
  "publication": "2026-12-03T08:00:00+04:00"
},
{
  "code": "A1S5M2",
  "annee": 1,
  "semaine": 5,
  "discipline": "M",
  "activite": 2,
  "titre": "Longueurs, périmètres et optimisation de découpe",
  "description": "Calculer un contour utile en distinguant 3 et 4 côtés.",
  "lien": "./applications/A1S5M2/index.html",
  "publication": "2026-12-04T12:45:00+04:00"
},
{
  "code": "A1S5P1",
  "annee": 1,
  "semaine": 5,
  "discipline": "P",
  "activite": 1,
  "titre": "Dilution et sécurité des solutions d’atelier",
  "description": "Calculer les dilutions, choisir la verrerie et repérer les précautions des solutions d’atelier.",
  "lien": "./applications/A1S5P1/index.html",
  "publication": "2026-12-03T07:45:00+04:00"
}
];
