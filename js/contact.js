
function envoyerMessage() {
    


    // Récupération des champs

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var objet = document.getElementById("objet").value.trim();
    var message = document.getElementById("message").value.trim();

    // Vérification des champs

    if (nom == "" || email == "" ||
        objet == "" || message == "") {

        alert("Veuillez remplir tous les champs.");
        return;
    }

    // Préparation du contenu du mail

    var contenu = "Nom : " + nom +
                  "\nEmail : " + email +
                  "\n\nMessage :\n" + message;

    // Construction du lien mailto

    var lien = "mailto:malekghamgui270@gmail.com" +
               "?subject=" + encodeURIComponent(objet) +
               "&body=" + encodeURIComponent(contenu);

    // Ouverture de la messagerie

    window.location.href = lien;

    // Affichage du message d'information

    var confirmation = document.getElementById("confirmationContact");

    confirmation.innerHTML =
        "Votre message est préparé. " +
        "Veuillez finaliser son envoi dans votre messagerie.";

    confirmation.style.display = "block";
}


// Réinitialisation du formulaire

function effacerConfirmation() {

    var confirmation = document.getElementById("confirmationContact");

    confirmation.innerHTML = "";
    confirmation.style.display = "none";
}
