
document.getElementById("mode").onclick = function() {
    document.body.classList.toggle("sombre");
};



document.getElementById("formulaire").onsubmit = function() {

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (nom == "" || email == "" || message == "") {
        document.getElementById("resultat").innerHTML = "Remplissez tous les champs";
    }
    else {
        document.getElementById("resultat").innerHTML = "Message envoyé !";
    }

    return false;
};