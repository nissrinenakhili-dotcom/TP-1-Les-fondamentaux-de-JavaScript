let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

//Question 1 :

console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

//Question 2 :

console.log(prix + quantite);
console.log("lorsque l'opérateur + est utilisé avec deux chaînes de caractères, on'a une concaténation")

//Qustion 3 :

console.log(prix * quantite);
console.log("Lorsqu'on'a * comme operateur,js convertit automatiquement les chaînes numériques en nombres")

//Question 4 :

prix = Number(prix);
quantite = Number(quantite);

console.log(typeof prix);
console.log(typeof quantite);

//Question 5 :

let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;
console.log("Montant HT :", montantHT);
console.log("Montant TVA :", montantTVA);
console.log("Montant TTC :", montantTTC);