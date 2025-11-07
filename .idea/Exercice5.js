// Auteur : Samuel
// Date : 07.11.2025
// Description :

const dayjs = require('dayjs');

const Person = {
    nom: "Doe",
    prenom: "John",
    dateNaissance: "1900-05-15",
    pouvoir: "immortelle"
};

console.log("Nom :", Person.nom);
console.log("Prénom :", Person.prenom);
console.log("Date de naissance :", Person.dateNaissance);
console.log("Pouvoir :", Person.pouvoir);

const age = dayjs().diff(dayjs(Person.dateNaissance), 'year');
console.log("Âge :", age);

if (age > 100 && Person.pouvoir.toLowerCase() === "immortelle") {
    console.log("Wow ! Cette personne est vraiment impressionnante !");
}
