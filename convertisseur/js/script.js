let categorie = document.getElementById("categorie");
let depart = document.getElementById("depart");
let arrivee = document.getElementById("arrivee");
let valeur = document.getElementById("valeur");
let resultat = document.getElementById("resultat");

// Changer les unités selon la catégorie
function changerUnites() {

    if (categorie.value == "longueur") {
        depart.innerHTML = "<option>m</option><option>cm</option><option>km</option>";
        arrivee.innerHTML = depart.innerHTML;
    }

    else if (categorie.value == "masse") {
        depart.innerHTML = "<option>kg</option><option>g</option>";
        arrivee.innerHTML = depart.innerHTML;
    }

    else {
        depart.innerHTML = "<option>C</option><option>F</option>";
        arrivee.innerHTML = depart.innerHTML;
    }
}

categorie.onchange = changerUnites;

// Inverser les unités
document.getElementById("inverse").onclick = function() {
    let temp = depart.value;
    depart.value = arrivee.value;
    arrivee.value = temp;
};

// Conversion
document.getElementById("convertir").onclick = function() {

    let v = parseFloat(valeur.value);
    let r;

    if (valeur.value == "" || isNaN(v)) {
        resultat.innerHTML = "Valeur invalide !";
        return;
    }

    let d = depart.value;
    let a = arrivee.value;

    if (categorie.value == "longueur") {

        if (d == "km") v = v * 1000;
        else if (d == "cm") v = v / 100;

        if (a == "km") r = v / 1000;
        else if (a == "cm") r = v * 100;
        else r = v;
    }

    else if (categorie.value == "masse") {

        if (d == "g") v = v / 1000;

        if (a == "g") r = v * 1000;
        else r = v;
    }

    else {

        if (d == "F") v = (v - 32) * 5 / 9;

        if (a == "F") r = (v * 9 / 5) + 32;
        else r = v;
    }

    r = Math.round(r * 100) / 100;

    resultat.innerHTML = "Résultat : " + r + " " + a;
};

// Initialisation
changerUnites();