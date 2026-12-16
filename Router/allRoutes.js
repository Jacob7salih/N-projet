import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
  new Route("/", "Accueil", [], "/pages/home.html"),
  new Route("/galerie", "Galerie", [], "/pages/galerie.html"),
  new Route("/signin", "Connexion", ["disconnected"], "/pages/auth/signin.html", "/pages/js/auth/signin.js"),
  new Route("/signup", "Inscription", ["disconnected"], "/pages/auth/signup.html", "/pages/js/auth/signup.js"),
  new Route("/account", "Mon compte", ["client", "admin"], "/pages/auth/account.html"),
  new Route("/editPassword", "Changement mot de passe", ["client", "admin"], "/pages/auth/editPassword.html"),
  new Route("/allresa", "Vos réservations", ["client"], "/pages/réservations/allresa.html"),
  new Route("/reserver", "Réserver", ["client"], "/pages/réservations/reserver.html"),
];

//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "Quai Antique";
