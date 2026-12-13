//Question 1 :

let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};
console.log(produit);

//Question 2 :

produit.prix = 280;
console.log(produit);

//Question 3 :

produit.disponible = true;
console.log(produit);

//Question 4:

produit.description = null;
console.log(produit);

//Qustion 5:

delete produit.categorie;
console.log(produit);

//Question 6 :

console.log(produit.marque);
// la propriété marque n'existe pas dans notre objet donc le resultat est indefined (null signifie qu'une propriété existe, mais qu'elle ne possède actuellement aucune valeur.)