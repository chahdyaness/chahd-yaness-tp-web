let hamburger = document.getElementById("hamburger");
let menu = document.getElementById("menu");

hamburger.addEventListener("click", function() {
    menu.classList.toggle("active");
});

// Fermer le menu après le clic sur un lien
let liens = menu.getElementsByTagName("a");

for (let i = 0; i < liens.length; i++) {
    liens[i].addEventListener("click", function() {
        menu.classList.remove("active");
    });
}

// Formulaire de réservation
let formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function(event) {

    let nom = document.getElementById("nom").value;
    let date = document.getElementById("date").value;
    let personnes = document.getElementById("personnes").value;
    let message = document.getElementById("message");

    if (nom == "" || date == "" || personnes == "") {
        message.style.color = "red";
        message.innerHTML = "Veuillez remplir tous les champs.";
        event.preventDefault();
    }

    else if (personnes < 1) {
        message.style.color = "red";
        message.innerHTML = "Le nombre de personnes doit être supérieur à 0.";
        event.preventDefault();
    }

    else {
        event.preventDefault();
        message.style.color = "green";
        message.innerHTML = "Votre réservation est confirmée !";
        formulaire.reset();
    }

});