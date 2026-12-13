let p1 = {
    nom: "Souris",
    prix: 150
};
let p2 = p1;
p2.prix = 200;

//Question 1 : 

console.log(p1.prix);
console.log(p2.prix);

//Question 2:

console.log("p1 et p2 font référence au même objet en mémoire , donc nous modifions l'objet partagé par les 2 var.")

//Question 3:

//Question 4:

let p3 = { ...p1 }; //créer un nouvel objet en recopiant les propriétés de p1
console.log(p3);

//Question 5:

p3.prix = 300;
console.log(p3.prix);

//Question 6:

console.log("p1 :", p1);
console.log("p2 :", p2);
console.log("p1 et p2 partagent le même objet.")
console.log("p3 :", p3);
console.log("p3 est un nouvel objet indépendant.")

//Question 7:

console.log(p1 === p2);
console.log(p1 === p3);
console.log("On compare la valeur et le type.")