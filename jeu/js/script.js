let scoreJ = 0;
let scoreO = 0;

function jouer(joueur) {

    let choix = ["pierre", "feuille", "ciseaux"];

    let ordinateur = choix[Math.floor(Math.random() * 3)];

    let resultat = document.getElementById("resultat");

    if (joueur == ordinateur) {
        resultat.innerHTML = "Match nul !";
    }

    else if (
        (joueur == "pierre" && ordinateur == "ciseaux") ||
        (joueur == "feuille" && ordinateur == "pierre") ||
        (joueur == "ciseaux" && ordinateur == "feuille")
    ) {
        resultat.innerHTML = "Tu as gagné !";
        scoreJ++;
    }

    else {
        resultat.innerHTML = "Tu as perdu !";
        scoreO++;
    }

    document.getElementById("scoreJ").innerHTML = scoreJ;
    document.getElementById("scoreO").innerHTML = scoreO;

    resultat.innerHTML += "<br>Ton choix : " + joueur;
    resultat.innerHTML += "<br>Choix ordinateur : " + ordinateur;
}

// Les boutons du jeu

document.getElementById("pierre").addEventListener("click", function() {
    jouer("pierre");
});

document.getElementById("feuille").addEventListener("click", function() {
    jouer("feuille");
});

document.getElementById("ciseaux").addEventListener("click", function() {
    jouer("ciseaux");
});

// Bouton recommencer

document.getElementById("reset").addEventListener("click", function() {

    scoreJ = 0;
    scoreO = 0;

    document.getElementById("scoreJ").innerHTML = 0;
    document.getElementById("scoreO").innerHTML = 0;

    document.getElementById("resultat").innerHTML = "Le résultat apparaîtra ici";

});