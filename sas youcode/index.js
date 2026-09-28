// var prompt = require('prompt-sync')();

// function menu() {
// console.log(`=================================`)
// console.log(`RAILWAY MANAGER`)
// console.log(`=================================`)
// console.log( `1. Afficher les trajets
// 2. Acheter un ticket
// 3. Afficher les tickets
// 4. Annuler un ticket
// 5. Rechercher un ticket
// 6. Filtrer les trajets
// 7. Trier les trajets
// 0. Quitter
// Votre choix :`)
// }

// //les traje

//  function lesTrajets (trips) {
//     console.log(trips)
//     for (let trip of trips){
//         console.log(trip)
//     }
   
//     }
 
//     const trips = [
//     {
//         id: 1,
//         departure: "Safi",
//         destination: "Youssoufia",
//         departureTime: "07:30",
//         arrivalTime: "08:30",
//         price: 25,
//         availableSeats: 50
//     },
//     {
//         id: 2,
//         departure: "Safi",
//         destination: "Marrakech",
//         departureTime: "08:00",
//         arrivalTime: "10:30",
//         price: 90,
//         availableSeats: 50
//     },
//     {
//         id: 3,
//         departure: "Safi",
//         destination: "Casablanca",
//         departureTime: "09:00",
//         arrivalTime: "13:00",
//         price: 140,
//         availableSeats: 50
//     },
//     {
//         id: 4,
//         departure: "Youssoufia",
//         destination: "Marrakech",
//         departureTime: "09:15",
//         arrivalTime: "11:00",
//         price: 65,
//         availableSeats: 50
//     },
//     {
//         id: 5,
//         departure: "Youssoufia",
//         destination: "Casablanca",
//         departureTime: "10:00",
//         arrivalTime: "13:30",
//         price: 110,
//         availableSeats: 50
//     },
//     {
//         id: 6,
//         departure: "Marrakech",
//         destination: "Casablanca",
//         departureTime: "11:30",
//         arrivalTime: "14:30",
//         price: 120,
//         availableSeats: 50
//     },
//     {
//         id: 7,
//         departure: "Marrakech",
//         destination: "Rabat",
//         departureTime: "12:00",
//         arrivalTime: "16:00",
//         price: 150,
//         availableSeats: 50
//     },
//     {
//         id: 8,
//         departure: "Casablanca",
//         destination: "Rabat",
//         departureTime: "14:00",
//         arrivalTime: "15:15",
//         price: 40,
//         availableSeats: 50
//     },
//     {
//         id: 9,
//         departure: "Casablanca",
//         destination: "Kenitra",
//         departureTime: "15:00",
//         arrivalTime: "16:45",
//         price: 55,
//         availableSeats: 50
//     },
//     {
//         id: 10,
//         departure: "Rabat",
//         destination: "Kenitra",
//         departureTime: "16:00",
//         arrivalTime: "16:45",
//         price: 30,
//         availableSeats: 50
//     },
//     {
//         id: 11,
//         departure: "Rabat",
//         destination: "Fes",
//         departureTime: "17:00",
//         arrivalTime: "19:30",
//         price: 95,
//         availableSeats: 50
//     },
//     {
//         id: 12,
//         departure: "Kenitra",
//         destination: "Fes",
//         departureTime: "17:30",
//         arrivalTime: "20:00",
//         price: 85,
//         availableSeats: 50
//     },
//     {
//         id: 13,
//         departure: "Fes",
//         destination: "Meknes",
//         departureTime: "08:30",
//         arrivalTime: "09:20",
//         price: 35,
//         availableSeats: 50
//     },
//     {
//         id: 14,
//         departure: "Fes",
//         destination: "Oujda",
//         departureTime: "10:00",
//         arrivalTime: "13:30",
//         price: 130,
//         availableSeats: 50
//     },
//     {
//         id: 15,
//         departure: "Meknes",
//         destination: "Rabat",
//         departureTime: "11:00",
//         arrivalTime: "13:30",
//         price: 80,
//         availableSeats: 50
//     },
//     {
//         id: 16,
//         departure: "Meknes",
//         destination: "Casablanca",
//         departureTime: "12:00",
//         arrivalTime: "15:00",
//         price: 105,
//         availableSeats: 50
//     },
//     {
//         id: 17,
//         departure: "Casablanca",
//         destination: "El Jadida",
//         departureTime: "16:30",
//         arrivalTime: "18:00",
//         price: 50,
//         availableSeats: 50
//     },
//     {
//         id: 18,
//         departure: "El Jadida",
//         destination: "Safi",
//         departureTime: "18:30",
//         arrivalTime: "20:30",
//         price: 60,
//         availableSeats: 50
//     },
//     {
//         id: 19,
//         departure: "Marrakech",
//         destination: "Agadir",
//         departureTime: "15:00",
//         arrivalTime: "18:30",
//         price: 100,
//         availableSeats: 50
//     },
//     {
//         id: 20,
//         departure: "Agadir",
//         destination: "Safi",
//         departureTime: "19:00",
//         arrivalTime: "22:00",
//         price: 95,
//         availableSeats: 50
//     }
// ];
  
//  function acheterTicket() {}
//  function afficherTickets() {}
// function annulerTickets() {
//     for (let i = 0 ; i < trips.length ;i++){
//         const trip = trips[i]
//         console.log((i + 1).toString() + ":", trip.availableSeats )
//     }
// }
// function rechercherTickets() { }
// function filtrertrajets() {}
// function trierTrajets() {}
// function quitter() {
//     menu()
 
// }

// menu()
// let keepGoing = true;
// while (keepGoing){
// const choix = prompt(("Votre choix: (0-7)"))
//    switch(choix){
//     case "1":
//       lesTrajets(trips)
//     break;
//      case "2":
//       acheterTicket()
//     break;
//      case "3":
//       afficherTickets()
//     break;
//      case "4":
//       annulerTickets()
//     break;
//      case "5":
//        rechercherTickets()
//     break;
//      case "6":
//        filtrertrajets()
//     break;
//      case "7":
//       trierTrajets()
//     break;
//  case "0":
//       keepGoing = false;
//       quitter()
//     break;

// default:
//     console.log("Invalid")

//    }
// }



function afficherCandidats() {
    if (candidats.length === 0) {
        console.log("\nAucun candidat enregistré pour le moment.");
        return;
    }

    console.log(" Options d'affichage ");
    console.log("1. Affichage normal");
    console.log("2. Trier par nombre de votes (décroissant)");
    console.log("3. Filtrer par parti politique");
    
    const vue = prompt("Choisissez une vue (1-3) : ").replace(/["']/g, "").trim();

    let listeAAfficher = [candidats];

    if (vue === '2') {
        trierCandidatsParVotes(listeAAfficher);
    } else if (vue === '3') {
        const parti = prompt("Entrez le nom du parti politique : ").replace(/["']/g, "").trim();
        listeAAfficher = listeAAfficher.filter(c => c.partiPolitique?.toLowerCase() === parti.toLowerCase());
    }

    if (listeAAfficher.length === 0) {
        console.log("Aucun candidat trouvé pour ces critères.");
        return;
    }

    console.log(" Liste des candidats ");
    
    const resultatAffichage = listeAAfficher.map(c => {
        const votes = c.electeurs?.length || 0;
        return `CIN: ${c.cin} | Nom: ${c.nom} ${c.prenom} | Parti: ${c.partiPolitique} | Âge: ${c.age} | Votes: ${votes}`;
    });
    
    console.log(resultatAffichage.join('\n'));
}

// 4. Voter pour un candidat
function voter() {
    console.log(" Espace de Vote ");
    const cinElecteur = prompt("Veuillez saisir votre CIN (Électeur) : ").trim();

    let aDejaVote = false;
    for (let i = 0; i < candidats.length; i++) {
        if (candidats[i].electeurs?.includes(cinElecteur)) {
            aDejaVote = true;
            break;
        }
    }

    if (aDejaVote) {
        console.log("Vous avez déjà voté et vous n'avez pas le droit de modifier votre vote ni de voter à nouveau");
        return;
    }

    const cinCandidat = prompt("Saisissez la CIN du candidat pour lequel vous souhaitez voter : ").trim();
    const candidatIndex = candidats.findIndex(c => c.cin === cinCandidat);

    if (candidatIndex !== -1) {
        if (!candidats[candidatIndex].electeurs) {
            candidats[candidatIndex].electeurs = [];
        }
        candidats[candidatIndex].electeurs.push(cinElecteur);
        console.log("Vote enregistré avec succès !");
    } else {
        console.log("Erreur : Candidat introuvable avec cette CIN.");
    }
}

// 5. Modifier les informations d'un candidat
function modifierCandidat() {
    const cin = prompt("Entrez la CIN du candidat à modifier : ").trim();

    const candidat = candidats.find(c => c.cin === cin);

    if (!candidat)
         {
        console.log("Candidat introuvable.");
        return;
    }

    console.log("1. Modifier le parti politique");

    console.log("2. Modifier l'âge");

    const choix = prompt("Que souhaitez-vous modifier ? (1-2) : ").trim();

    if (choix === '1') {
        let nouveauParti = prompt("Nouveau parti politique : ").trim();
        
        if (nouveauParti === "") {
            nouveauParti = "Indépendant";
        }
        
        candidat.partiPolitique = nouveauParti;
        console.log("Parti politique mis à jour.");
    } else if (choix === '2') {
        candidat.age = parseInt(prompt("Nouvel âge : ").trim());
        console.log("Âge mis à jour.");
    } else {
        console.log("Option invalide.");
    }
}

// 6. Supprimer un candidat
function supprimerCandidat() {
    const cin = prompt("Entrez la CIN du candidat à supprimer : ").trim();
    const index = candidats.findIndex(c => c.cin === cin);

    if (index !== -1) {
        candidats.splice(index, 1);
        console.log("Le candidat a été retiré de la liste avec succès.");
    } else {
        console.log("Candidat introuvable.");
    }
}

// 7. Rechercher des candidats par Nom
function rechercherCandidat() {
    const input = prompt("Entrez le nom du candidat recherché : ");
    const nomRecherche = input.replace(/["']/g, "").trim().toLowerCase();
    
    const resultats = candidats.filter(c => (c.nom || "").toLowerCase().includes(nomRecherche));

    if (resultats.length > 0) {
        console.log(" Résultats de la recherche ");
        for (let i = 0; i < resultats.length; i++) {
            const c = resultats[i];
            console.log(`CIN: ${c.cin} | Nom: ${c.nom} ${c.prenom} | Parti: ${c.partiPolitique}`);
        }
    } else {
        console.log("Aucun candidat trouvé avec ce nom.");
    }
}

// 8. Statistiques de l'élection
function afficherStatistiques() {
    console.log(" Statistiques de l'élection ");
    console.log(`Nombre total de candidats : ${candidats.length}`);
    
    let totalVotes = 0;
    for (let i = 0; i < candidats.length; i++) {
        totalVotes += candidats[i].electeurs?.length || 0;
    }
    console.log(`Nombre total de votes exprimés : ${totalVotes}`);
    
    console.log("Top 3 des candidats :");
    
    let candidatsTries = [candidats];
    trierCandidatsParVotes(candidatsTries);
    
    let limite = candidatsTries.length < 3 ? candidatsTries.length : 3;
    for (let i = 0; i < limite; i++) {
        const c = candidatsTries[i];
        const votes = c.electeurs?.length || 0;
        console.log(`${i + 1}. ${c.nom} ${c.prenom} - ${votes} votes`);
    }

    console.log("Nombre de candidats par parti politique :");
    const statsPartis = {};
    
    for (let i = 0; i < candidats.length; i++) {
        const parti = candidats[i].partiPolitique || "Inconnu";
        if (statsPartis[parti]) {
            statsPartis[parti]++;
        } else {
            statsPartis[parti] = 1;
        }
    }

    for (const parti in statsPartis) {
        console.log(`- ${parti} : ${statsPartis[parti]} candidat(s)`);
    }
}

// Démarrage
demarrerApplication();



function voter() {

    console.log("\n===== ESPACE DE VOTE =====");

    let cinElecteur = prompt(
        "Entrez votre CIN : "
    );

    // Vérifier si l'électeur a déjà voté
    for (let i = 0; i < candidats.length; i++) {

        if (candidats[i].electeurs.includes(cinElecteur)) {

            console.log(
                "Vous avez déjà voté et vous n’avez pas " +
                "le droit de modifier votre vote ni de voter à nouveau"
            );

            return;
        }
    }

    // Demander le candidat
    let cinCandidat = prompt(
        "Entrez la CIN du candidat pour lequel vous souhaitez voter : "
    );

    // Chercher le candidat
    const candidat = candidats.find(
        candidat => candidat.cin === cinCandidat
    );

    if (!candidat) {

        console.log("Candidat introuvable.");
        return;
    }

    // Ajouter le vote
    candidat.electeurs.push(cinElecteur);

    console.log("Vote enregistré avec succès !");
}



function afficherCandidats() {

    // Faire une copie du tableau
    let liste = [...candidats];

    // Bubble Sort
    for (let i = 0; i < liste.length - 1; i++) {

        for (let j = 0; j < liste.length - 1 - i; j++) {

            if (
                liste[j].electeurs.length <
                liste[j + 1].electeurs.length
            ) {

                // Échanger les deux candidats
                let temp = liste[j];

                liste[j] = liste[j + 1];

                liste[j + 1] = temp;
            }
        }
    }


    // Afficher les candidats
    for (let i = 0; i < liste.length; i++) {

        const candidat = liste[i];

        console.log(`# Candidat ${i + 1}:`);
        console.log(`CIN: ${candidat.cin}`);
        console.log(`Nom: ${candidat.nom}`);
        console.log(`Prénom: ${candidat.prenom}`);
        console.log(`Parti politique: ${candidat.partiPolitique}`);
        console.log(`Âge: ${candidat.age}`);
        console.log(`Nombre de votes: ${candidat.electeurs.length}`);
        console.log("-------------------------");
    }
}




function afficherCandidats() {

    console.log("===== Options d'affichage =====");
    console.log("1. Affichage normal");
    console.log("2. Trier par nombre de votes (décroissant)");
    console.log("3. Filtrer par parti politique");

    let choix = prompt("Votre choix : ");

    // Faire une copie du tableau
    let liste = [...candidats];


    // =====================================
    // OPTION 2 : BUBBLE SORT
    // =====================================

    if (choix === "2") {

        for (let i = 0; i < liste.length - 1; i++) {

            for (let j = 0; j < liste.length - 1 - i; j++) {

                if (
                    liste[j].electeurs.length <
                    liste[j + 1].electeurs.length
                ) {

                    let temp = liste[j];

                    liste[j] = liste[j + 1];

                    liste[j + 1] = temp;
                }
            }
        }
    }


    // =====================================
    // OPTION 3 : FILTRER PAR PARTI
    // =====================================

    else if (choix === "3") {

        let parti = prompt(
            "Entrez le parti politique : "
        );

        liste = liste.filter(
            candidat =>
                candidat.partiPolitique.toLowerCase() ===
                parti.toLowerCase()
        );
    }


    // =====================================
    // AFFICHER LES CANDIDATS
    // =====================================

    if (liste.length === 0) {

        console.log("Aucun candidat trouvé.");

        return;
    }


    for (let i = 0; i < liste.length; i++) {

        const candidat = liste[i];

        console.log(`# Candidat ${i + 1}:`);
        console.log(`CIN: ${candidat.cin}`);
        console.log(`Nom: ${candidat.nom}`);
        console.log(`Prénom: ${candidat.prenom}`);
        console.log(`Parti politique: ${candidat.partiPolitique}`);
        console.log(`Âge: ${candidat.age}`);
        console.log(`Nombre de votes: ${candidat.electeurs.length}`);

        console.log("-------------------------");
    }
}
