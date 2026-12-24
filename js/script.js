
function corrigerQuiz() {

    // Tableau des bonnes réponses

    var bonnesReponses = [
        "Tunis",
        "Dinar",
        "El Jem",
        "Rouge et blanc",
        "Méditerranée",
        "Sidi Bou Saïd",
        "Couscous",
        "1956",
        "Kairouan",
        "Djerba"
    ];

    var score = 0;
    var correction = "<ol>";

    // Parcourir les 10 questions

    for (var i = 0; i < bonnesReponses.length; i++) {

        // Récupérer la réponse sélectionnée

        var reponse = document.querySelector(
            'input[name="q' + (i + 1) + '"]:checked'
        );

        // Vérifier si la réponse est correcte

        if (reponse != null &&
            reponse.value == bonnesReponses[i]) {

            score++;

            correction +=
                '<li class="bonne-reponse">' +
                'Question ' + (i + 1) +
                ' : ' + bonnesReponses[i] +
                ' — Bonne réponse !</li>';

        } else {

            correction +=
                '<li class="mauvaise-reponse">' +
                'Question ' + (i + 1) +
                ' : Mauvaise réponse.<br>' +
                'Bonne réponse : ' + bonnesReponses[i] +
                '</li>';

        }

    }

    correction += "</ol>";

    // Message selon le score

    var message;

    if (score == 10) {

        message = "Excellent ! Vous connaissez parfaitement la Tunisie.";

    } else if (score >= 7) {

        message = "Très bien ! Vous connaissez bien la Tunisie.";

    } else if (score >= 5) {

        message = "Bon résultat ! Encore quelques découvertes à faire.";

    } else {

        message = "Continuez à découvrir notre beau pays !";

    }

    // Récupérer la section résultat

    var resultat = document.getElementById("resultatQuiz");

    // Afficher le score et la correction

    resultat.innerHTML =
        "<h2>Votre résultat</h2>" +
        '<p class="score-quiz">' + score + "/10</p>" +
        '<p class="message-quiz">' + message + "</p>" +
        '<div class="correction-quiz">' +
        "<h3>Correction du quiz</h3>" +
        correction +
        "</div>";

    // Rendre la section visible

    resultat.style.display = "block";

    // Descendre vers le résultat

    resultat.scrollIntoView({ behavior: "smooth" });

}


// Fonction pour recommencer le quiz

function recommencerQuiz() {

    var resultat = document.getElementById("resultatQuiz");

    // Effacer le résultat

    resultat.innerHTML = "";

    // Masquer la section résultat

    resultat.style.display = "none";

}
