var prompt = require('prompt-sync')();

// Colors
const reset = "\x1b[0m";
const red = "\x1b[31m";
const green = "\x1b[32m";
const yellow = "\x1b[33m";
const blue = "\x1b[34m";
const cyan = "\x1b[36m";
const white = "\x1b[37m";
const bold = "\x1b[1m";


// candidats
const candidats = [{
    cin: "Ac123456",
    nom: "Boushaba",
    prenom: "Soufiane",
    partiPolitique: "Indépendant",
    age: 40,
    electeurs: []
},
{
    cin: "AB228222",
    nom: "ahmad",
    prenom: "amin",
    partiPolitique: "Indépendant",
    age: 30,
    electeurs: []
},
{
    cin: "FG25822",
    nom: "Mohamed",
    prenom: "ahmad",
    partiPolitique: "Indépendant",
    age: 32,
    electeurs: []
},
{
    cin: "CB543216",
    nom: "Ali",
    prenom: "lahsaini",
    partiPolitique: "Indépendant",
    age: 40,
    electeurs: ["EL847293", "EL192847", "EL563921"]
},
{
    cin: "CD582741",
    nom: "Alaoui",
    prenom: "Yassine",
    partiPolitique: "Parti du Progrès",
    age: 45,
    electeurs: ["EL384756", "EL729183"]
},
{
    cin: "EF914625",
    nom: "Bennani",
    prenom: "Salma",
    partiPolitique: "Indépendant",
    age: 38,
    electeurs: ["EL615294", "EL847561", "EL293847", "EL561738"]
},
{
    cin: "GH367819",
    nom: "El Amrani",
    prenom: "Omar",
    partiPolitique: "Parti National",
    age: 52,
    electeurs: ["EL918273", "EL374829"]
},
{
    cin: "IJ745382",
    nom: "Chakir",
    prenom: "Nadia",
    partiPolitique: "Indépendant",
    age: 41,
    electeurs: ["EL482716", "EL735192", "EL619384"]
},
{
    cin: "KL296514",
    nom: "Fassi",
    prenom: "Mehdi",
    partiPolitique: "Parti Social",
    age: 47,
    electeurs: ["EL827361"]
},
{
    cin: "MN638927",
    nom: "Tazi",
    prenom: "Imane",
    partiPolitique: "Parti du Progrès",
    age: 36,
    electeurs: ["EL391827", "EL562914", "EL748293"]
},
{
    cin: "OP471836",
    nom: "Rami",
    prenom: "Karim",
    partiPolitique: "PAM",
    age: 49,
    electeurs: ["EL617283", "EL928374"]
},
{
    cin: "QR853219",
    nom: "Berrada",
    prenom: "Hajar",
    partiPolitique: "Parti National",
    age: 43,
    electeurs: ["EL283746", "EL516928", "EL739182", "EL462817"]
},
{
    cin: "ST624738",
    nom: "Naciri",
    prenom: "Amine",
    partiPolitique: "Indépendant",
    age: 39,
    electeurs: ["EL194827", "EL638271"]
}];


// menu
function menu() {
  console.clear();
  console.log(bold + cyan + "=====================================" + reset);
  console.log(bold + cyan + " Bienvenue dans l'application Elections " + reset);
  console.log(bold + cyan + "=====================================" + reset);

  let keepGoing = true;

  while (keepGoing) {
    console.log(bold + yellow +"\n==          MENU PRINCIPAL              ==" + reset);

    console.log(cyan + "== 1 - Ajouter un candidat              ==" + reset);
    console.log(cyan + "== 2 - Ajouter plusieurs candidats      ==" + reset);
    console.log(cyan + "== 3 - Afficher la liste des candidats  ==" + reset);
    console.log(cyan + "== 4 - Voter pour un candidat           ==" + reset);
    console.log(cyan + "== 5 - Modifier un candidat             ==" + reset);
    console.log(cyan + "== 6 - Supprimer un candidat            ==" + reset);
    console.log(cyan + "== 7 - Rechercher un candidat par nom   ==" + reset);
    console.log(cyan + "== 8 - Statistiques de l'élection       ==" + reset);
    console.log(red + "== 0 - Quitter " + reset);

    const choix = prompt("Votre choix : ");

    switch (choix) {
      case "1":
        console.clear();
        ajouterCandidat();
        break;
      case "2":
        console.clear();
        ajouterPlusieursCandidats();
        break;
      case "3":
        console.clear();
        afficherCandidats(candidats);
        break;
      case "4":
        console.clear();
        voter();
        break;
      case "5":
        console.clear();
        modifierCandidat();
        break;
      case "6":
        console.clear();
        supprimerCandidat();
        break;
      case "7":
        console.clear();
        rechercherCandidat(candidats);
        break;
      case "8":
        console.clear();
        afficherStatistiques();
        break;
      case "0":
        console.clear();
        keepGoing = false;
        console.log(green + "Au revoir !" + reset);
        break;
      default:
        console.clear();
        console.log(red + "Choix invalide, réessayez." + reset);
    }
  }
}

menu();

// ajouter un candidat
function ajouterCandidat() {
  let cin = prompt("CIN: ");

  const existe = candidats.find(candidat => candidat.cin === cin);

  if (existe) {
    console.log(red + "Erreur : cette CIN existe déjà." + reset);
    return;
  }

  let nom = prompt("Nom : ");
  let prenom = prompt("Prénom : ");
  let partiPolitique = prompt("Parti politique : ");
  let age = parseInt(prompt("Âge : ")); 

if (age === "") {
  console.log(red + "Erreur : l'âge doit être un nombre." + reset);
  return;
}

  let newCandidat = {
    cin: cin,
    nom: nom,
    prenom: prenom,
    partiPolitique: partiPolitique,
    age: age,
    electeurs: []
  };

  candidats.push(newCandidat);
  console.log(green + "Candidat ajouté avec succès !" + reset);
}


// ajouter plusieurs
function ajouterPlusieursCandidats() {
  const nombre = parseInt(prompt("Combien de candidats voulez-vous ajouter ? "));

  for (let i = 0; i < nombre; i++) {
    console.log(cyan + "\n--- Candidat " + (i + 1) + " ---" + reset);
    ajouterCandidat();
  }
}


// afficher
function afficherCandidats(candidats) {

  console.log(yellow + "1. Afficher tous les candidats" + reset);
  console.log(yellow + "2. Trier par nombre de votes" + reset);
  console.log(yellow + "3. Filtrer par parti politique" + reset);

  let choix = Number(prompt("Votre choix : "));

  if (choix === 1) {
    for (let i = 0; i < candidats.length; i++) {
      console.log(bold + cyan + "# Candidat " + (i + 1) + ":" + reset);
      console.log("CIN: " + candidats[i].cin);
      console.log("Nom: " + candidats[i].nom);
      console.log("Prénom: " + candidats[i].prenom);
      console.log("Parti politique: " + candidats[i].partiPolitique);
      console.log("Âge: " + candidats[i].age);
      console.log("Nombre de votes: " + green + candidats[i].electeurs.length + reset);
      console.log(blue + "-------------" + reset);
    }
  }
  else if (choix === 2) {

    // bubble sort  
    let candidatsTries = candidats.slice();

    for (let i = 0; i < candidatsTries.length - 1; i++) {
      for (let j = 0; j < candidatsTries.length - 1 - i; j++) {

        if (candidatsTries[j].electeurs.length < candidatsTries[j + 1].electeurs.length) {

          
          let temp = candidatsTries[j];
          candidatsTries[j] = candidatsTries[j + 1];
          candidatsTries[j + 1] = temp;
        }
      }
    }

    for (let i = 0; i < candidatsTries.length; i++) {
      console.log(bold + cyan + "# Candidat " + (i + 1) + ":" + reset);
      console.log("CIN: " + candidatsTries[i].cin);
      console.log("Nom: " + candidatsTries[i].nom);
      console.log("Prénom: " + candidatsTries[i].prenom);
      console.log("Parti politique: " + candidatsTries[i].partiPolitique);
      console.log("Âge: " + candidatsTries[i].age);
      console.log("Nombre de votes: " + green + candidatsTries[i].electeurs.length + reset);
      console.log(blue + "-------------" + reset);
    }
  }
  else if (choix === 3) {
    let parti = prompt("Nom du parti politique : ");

    let candidatsFiltres = candidats.filter(candidat =>
      candidat.partiPolitique.toLowerCase() === parti.toLowerCase()
    );

    if (candidatsFiltres.length === 0) {
      console.log(red + "Aucun candidat trouvé pour ce parti." + reset);
      return;
    }

    for (let i = 0; i < candidatsFiltres.length; i++) {
      console.log(bold + cyan + "# Candidat " + (i + 1) + ":" + reset);
      console.log("CIN: " + candidatsFiltres[i].cin);
      console.log("Nom: " + candidatsFiltres[i].nom);
      console.log("Prénom: " + candidatsFiltres[i].prenom);
      console.log("Parti politique: " + candidatsFiltres[i].partiPolitique);
      console.log("Âge: " + candidatsFiltres[i].age);
      console.log("Nombre de votes: " + green + candidatsFiltres[i].electeurs.length + reset);
      console.log(blue + "-------------" + reset);
    }
  }
  else {
    console.log(red + "Choix invalide." + reset);
  }
}


// voter
function voter() {
  let cinElecteur = prompt("Votre CIN : ");

  // check si déjà voté
  for (let i = 0; i < candidats.length; i++) {
    if (candidats[i].electeurs.includes(cinElecteur)) {
      console.log(red + "Vous avez déjà voté et vous n’avez pas le droit de modifier votre vote ni de voter à nouveau" + reset);
      return;
    }
  }

  let cinCandidat = prompt("CIN du candidat : ");
let candidat;

for (let i = 0; i < candidats.length; i++) {

    if (candidats[i].cin === cinCandidat) {
        candidat = candidats[i];
    }

}

if (candidat === undefined) {

    console.log(red + "Candidat introuvable." + reset);
    return;

}

candidat.electeurs.push(cinElecteur);

console.log(green + "Votre vote a été enregistré !" + reset);

}
 // modifier
function modifierCandidat() {

  let cin = prompt("Entrez la CIN du candidat : ");

  let candidat = candidats.find(candidat => candidat.cin === cin);

  if (candidat === undefined) {
    console.log(red + "Candidat introuvable." + reset);
    return;
  }

  console.log(green + "Candidat trouvé !" + reset);

  let parti = prompt("Nouveau parti politique : ");
  let age = parseInt(prompt("Nouvel âge : "));

  if (age === "") {
    console.log(red + "Erreur : l'âge doit être un nombre." + reset);
    return;
  }

  candidat.partiPolitique = parti;
  candidat.age = age;

  console.log(green + "Candidat modifié avec succès !" + reset);
}



// supprimer
function supprimerCandidat() {
  let cin = prompt("Entrez la CIN du candidat : ");

  let index = -1;

  for (let i = 0; i < candidats.length; i++) {
    if (candidats[i].cin === cin) {
      index = i;
      break;
    }
  }

  if (index === -1) {
    console.log(red + "Candidat introuvable." + reset);
    return;
  }

  candidats.splice(index, 1);
  console.log(green + "Candidat supprimé avec succès !" + reset);
}


// rechercher
function rechercherCandidat(candidats) {
  let nomRecherche = prompt("Entrez le nom du candidat : ");

  let find = false;

  for (let i = 0; i < candidats.length; i++) {
    if (candidats[i].nom.toLowerCase().includes(nomRecherche.toLowerCase())) {
      find = true;
      console.log(bold + cyan + "# Candidat " + (i + 1) + ":" + reset);
      console.log("CIN: " + candidats[i].cin);
      console.log("Nom: " + candidats[i].nom);
      console.log("Prénom: " + candidats[i].prenom);
      console.log("Parti politique: " + candidats[i].partiPolitique);
      console.log("Âge: " + candidats[i].age);
      console.log("Nombre de votes: " + green + candidats[i].electeurs.length + reset);
      console.log(blue + "--------------------" + reset);
    }
  }

  if (find === false) {
    console.log(red + "Aucun candidat trouvé." + reset);
  }
}


// stats
function afficherStatistiques() {

  

  
  let numberOfCandidat = candidats.length;

 
  let numberOfVoter = 0;

  for (let candidat of candidats) {
    numberOfVoter = numberOfVoter + candidat.electeurs.length;
  }


 
  for (let i = 0; i < candidats.length - 1; i++) {

    for (let j = 0; j < candidats.length - 1 - i; j++) {

      if (
        candidats[j].electeurs.length < candidats[j + 1].electeurs.length) {

        let temp = candidats[j];
        candidats[j] = candidats[j + 1];
        candidats[j + 1] = temp;
      }
    }

  }


  // TOP 3

console.log(bold + yellow + "===== STATISTIQUES =====" + reset);
console.log( "== Nombre de candidats : " + cyan + numberOfCandidat + reset);
console.log(" == Nombre total de votes : " + green + numberOfVoter + reset);

console.log(bold + yellow + "      ===== TOP 3 ====="+ reset);

let nombreTop = 3;

if (candidats.length < 3) {
  nombreTop = candidats.length;
}

for (let i = 0; i < nombreTop; i++) {

  console.log((i + 1) + " - " + candidats[i].nom + " " +
    candidats[i].prenom +" - " +
    candidats[i].electeurs.length + " votes");
 }
 }