const btnSingin = document.getElementById("btnSignin");
const mailInput = document.getElementById("EmailInput");
const passwordInput = document.getElementById("PasswordInput");

btnSingin.addEventListener("click", checkCredentials);

function checkCredentials() {
  // Remplacer ces comptes de démonstration par la vérification via l'API.
  const testAccounts = [
    { email: "test@mail.com", password: "123", role: "admin" },
    { email: "client@mail.com", password: "123", role: "client" },
  ];
  const account = testAccounts.find(
    (testAccount) =>
      testAccount.email === mailInput.value &&
      testAccount.password === passwordInput.value
  );

  if (account) {
    mailInput.classList.remove("is-invalid");
    passwordInput.classList.remove("is-invalid");
    alert("vous êtes connectez");

    // Il faudra recupérer le vrai token
    const token = "1HJ1FH1FJ1FFfdkjdgfueekjdhdhddjj";
    setToken(token);

    setCookie("role", account.role, 7);
    window.location.replace("/");
  }
  else {
    mailInput.classList.add("is-invalid");
    passwordInput.classList.add("is-invalid");
  }
}