// Auteur : Samuel
// Date : 07.11.2025
// Description :

// Addition
function addition(a, b) {
    return a + b;
}

// Soustraction
function soustraction(a, b) {
    return a - b;
}

// Multiplication
function multiplication(a, b) {
    return a * b;
}

// Division avec gestion d'erreur
function division(a, b) {
    if (b === 0) {
        throw new Error("Division par zéro interdite");
    }
    return a / b;
}

console.log("Addition 5 + 3 =", addition(5, 3));          // 8
console.log("Soustraction 10 - 4 =", soustraction(10, 4)); // 6
console.log("Multiplication 6 * 7 =", multiplication(6, 7)); // 42

// Gestion de la division par zéro avec try/catch
try {
    console.log("Division 20 / 4 =", division(20, 4));    // 5
    console.log("Division 10 / 0 =", division(10, 0));    // déclenche une erreur
} catch (error) {
    console.log("Erreur :", error.message);
}
