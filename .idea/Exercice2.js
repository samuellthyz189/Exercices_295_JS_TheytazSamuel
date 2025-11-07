// Auteur : Samuel
// Date : 07.11.2025
// Description :

// 1 Création d'une playlist avec 3 morceaux préférés
let playlist = ["Blinding Lights", "Viva La Vida", "Bohemian Rhapsody"];

// 2 Affiche le nombre de morceaux disponibles
console.log(`Nombre de morceaux dans la playlist : ${playlist.length}`);

// 3 Ton meilleur ami te conseille 2 nouveaux titres
let morceauxAmi = ["Shape of You", "Smells Like Teen Spirit"];

// 4 Ajoute ces 2 morceaux à ta playlist
playlist.push(...morceauxAmi);

// 5 Affiche le nouveau total de morceaux
console.log(`Nombre total de morceaux après ajout : ${playlist.length}`);

// 6 Fonction pour afficher la playlist de manière simple et naturelle
function afficherPlaylist(listeMorceaux) {
    console.log("🎵 Voici les morceaux disponibles dans ta playlist :");
    console.log(listeMorceaux.join(", "));
}

// 7 Affiche la playlist complète
afficherPlaylist(playlist);

// 8 Suppression du dernier morceau ajouté (le moins apprécié)
playlist.pop();
console.log("\nAprès avoir supprimé le dernier morceau ajouté :");
afficherPlaylist(playlist);

// 9 Suppression du 2ème morceau ajouté ("Viva La Vida")
playlist.splice(1, 1);
console.log("\nAprès avoir supprimé le 2ème morceau ajouté :");
afficherPlaylist(playlist);

// 10 Tentative de suppression du 7ème morceau ajouté (qui n'existe pas)
if (playlist.length >= 7) {
    playlist.splice(6, 1);
} else {
    console.log("\nLe 7ème morceau n'existe pas, aucune suppression effectuée.");
}
console.log("Après tentative de suppression du 7ème morceau :");
afficherPlaylist(playlist);
