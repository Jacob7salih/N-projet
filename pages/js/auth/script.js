const tokenCookieName = "accesstoken";
const RoleCookieName = "role";

const signoutBtn = document.getElementById("signout-btn");
if (signoutBtn) {
  signoutBtn.addEventListener("click", signout);
}

function getRole() {
  return getCookie(RoleCookieName);
}

function signout() {
  eraseCookie(tokenCookieName);
  eraseCookie(RoleCookieName);
  window.location.reload();
}


function setToken(token) {
  // pour place les tokens a cookies
  setCookie(tokenCookieName, token, 7);
}

function getToken() {
  return getCookie(tokenCookieName);
}


function setCookie(name, value, days) {
  var expires = "";
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
  var nameEQ = name + "=";
  var ca = document.cookie.split(';');
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

function eraseCookie(name) {
  document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
}
function isConnected() {
  return Boolean(getToken());
}

function showAndHideElementsForRoles() {
  const userConnected = isConnected();
  const role = getRole();

  document.querySelectorAll("[data-show]").forEach((element) => {
    let shouldShow;

    switch (element.dataset.show) {
      case "disconnected":
        shouldShow = !userConnected;
        break;
      case "connected":
        shouldShow = userConnected;
        break;
      case "admin":
        shouldShow = userConnected && role === "admin";
        break;
      case "client":
        shouldShow = userConnected && role === "client";
        break;
      default:
        return;
    }

    element.classList.toggle("d-none", !shouldShow);
  });
}