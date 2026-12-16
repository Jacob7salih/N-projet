import Route from "./Route.js";
import { allRoutes, websiteName } from "./allRoutes.js";

// Création d'une route pour la page 404 (page introuvable)
const route404 = new Route("/404", "Page introuvable", [], "/pages/404.html");

// Fonction pour récupérer la route correspondant à une URL donnée
const getRouteByUrl = (url) => {
  const normalizedUrl = url.length > 1 ? url.replace(/\/+$/, "") : url;
  let currentRoute = null;
  // Parcours de toutes les routes pour trouver la correspondance
  allRoutes.forEach((element) => {
    if (element.url == normalizedUrl) {
      currentRoute = element;
    }
  });
  // Si aucune correspondance n'est trouvée, on retourne la route 404
  if (currentRoute != null) {
    return currentRoute;
  } else {
    return route404;
  }
};

// Fonction pour charger le contenu de la page
const LoadContentPage = async () => {
  const path = window.location.pathname.length > 1
    ? window.location.pathname.replace(/\/+$/, "")
    : window.location.pathname;
  // Récupération de l'URL actuelle
  let actualRoute = getRouteByUrl(path);

  if (actualRoute.authorize.length > 0) {
    const userConnected = isConnected();
    const role = getRole();
    const isAuthorized =
      actualRoute.authorize.includes("disconnected")
        ? !userConnected
        : userConnected && actualRoute.authorize.includes(role);

    if (!isAuthorized) {
      actualRoute = route404;
    }
  }
  // Récupération du contenu HTML de la route

  const response = await fetch(actualRoute.pathHtml);
  if (!response.ok) {
    throw new Error(`Impossible de charger ${actualRoute.pathHtml}: ${response.status}`);
  }
  const html = await response.text();
  // Ajout du contenu HTML à l'élément avec l'ID "main-page"
  document.getElementById("main-page").innerHTML = html;

  // Ajout du contenu JavaScript
  if (actualRoute.pathJS != "") {
    // Création d'une balise script
    var scriptTag = document.createElement("script");
    scriptTag.setAttribute("type", "text/javascript");
    scriptTag.setAttribute("src", actualRoute.pathJS);

    // Ajout de la balise script au corps du document
    document.querySelector("body").appendChild(scriptTag);
  }

  // Changement du titre de la page
  document.title = actualRoute.title + " - " + websiteName;
  // afficher et masquer les element salon de role
  showAndHideElementsForRoles();

}

// Fonction pour gérer les événements de routage (clic sur les liens)
const routeEvent = (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const link = target && target.closest("a");
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    (link.target && link.target !== "_self") ||
    link.hasAttribute("download")
  ) {
    return;
  }

  const destination = new URL(link.href, window.location.href);
  if (
    destination.origin !== window.location.origin ||
    (destination.pathname === window.location.pathname && destination.hash)
  ) {
    return;
  }

  event.preventDefault();
  // Mise à jour de l'URL dans l'historique du navigateur
  window.history.pushState(
    {},
    "",
    `${destination.pathname}${destination.search}${destination.hash}`
  );
  // Chargement du contenu de la nouvelle page
  LoadContentPage();
};

// Gestion de l'événement de retour en arrière dans l'historique du navigateur
window.onpopstate = LoadContentPage;
document.addEventListener("click", routeEvent);
// Chargement du contenu de la page au chargement initial
LoadContentPage();