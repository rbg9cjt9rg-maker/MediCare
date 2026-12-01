alert("Bienvenue chez Centre médicale MediCare !");
let specialite1 = "Cardiologie";
alert(specialite1);

specialite2 = "Dermatologie";
alert(specialite2);
specialite3="Médecine Dentiste";
alert(specialite3);
specialite4="Médecine Pédiatrie";
alert(specialite4);
specialite5="Médecine Ophtalmologue"
alert(specialite5);
specialite6="Médecine Générale";
alert(specialite6);

document.getElementById("btnEnvoyer").addEventListener("click", function() {
  let nom2 = document.getElementById("nom").value;
  let email = document.getElementById("email").value;
  let specialite2 = document.getElementById("specialite").value;
  let message = document.getElementById("message").value;

  if (nom2 == "" || email == "" || specialite2 == "" || message == "") {
    alert("Veuillez remplir tous les champs obligatoires.");
  } else {
    alert("Merci " + nom2 + " ! Votre rendez-vous en " + specialite2 + " est bien envoyé ! On va vous appeler très vite 📞");
  }
});