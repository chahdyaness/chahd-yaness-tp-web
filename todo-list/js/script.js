let input = document.querySelector("#task input");
let add = document.getElementById("add");
let main = document.querySelector("main");
let remaining = document.getElementById("remaining");

// Compter les tâches restantes
function compter() {
    let tasks = main.querySelectorAll("li");
    let n = 0;

    tasks.forEach(function(task) {
        if (!task.querySelector("input").checked) {
            n++;
        }
    });

    remaining.textContent = n;
}

// Préparer les boutons
function preparer(task) {

    task.querySelector("[name='delete']").onclick = function() {
        task.remove();
        compter();
    };

    task.querySelector("[name='edit']").onclick = function() {
        let span = task.querySelector("span");
        let texte = prompt("Modifier la tâche :", span.textContent);

        if (texte !== null && texte.trim() !== "") {
            span.textContent = texte;
        }
    };

    task.querySelector("input").onchange = compter;
}

// Les tâches déjà existent
main.querySelectorAll("li").forEach(preparer);

// Ajouter une nouvelle tâche
add.onclick = function() {

    if (input.value.trim() === "") {
        alert("Ecrire une tâche !");
        return;
    }

    let li = document.createElement("li");
    let checkbox = document.createElement("input");
    let span = document.createElement("span");
    let supprimer = document.createElement("button");
    let modifier = document.createElement("button");

    checkbox.type = "checkbox";
    span.textContent = input.value;
    supprimer.textContent = "supprimer";
    supprimer.name = "delete";
    modifier.textContent = "modifier";
    modifier.name = "edit";

    li.append(checkbox, span, supprimer, modifier);
    main.append(li);

    span.onclick = function() {
        checkbox.click();
    };

    preparer(li);

    input.value = "";
    compter();
};

compter();
let toutes = document.querySelector('button[name="toutes"]');
let actives = document.querySelector('button[name="actives"]');
let terminees = document.querySelector('button[name="terminées"]');

toutes.onclick = function() {
    document.querySelectorAll("main li").forEach(function(task) {
        task.style.display = "list-item";
    });
};

actives.onclick = function() {
    document.querySelectorAll("main li").forEach(function(task) {
        if (task.querySelector("input").checked) {
            task.style.display = "none";
        } else {
            task.style.display = "list-item";
        }
    });
};

terminees.onclick = function() {
    document.querySelectorAll("main li").forEach(function(task) {
        if (task.querySelector("input").checked) {
            task.style.display = "list-item";
        } else {
            task.style.display = "none";
        }
    });
};