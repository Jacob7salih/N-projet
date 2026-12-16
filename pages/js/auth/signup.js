(() => {
  const inputNom = document.getElementById("NomInput");
  const inputPreNom = document.getElementById("PrenomInput");
  const inputMail = document.getElementById("EmailInput");
  const inputPassword = document.getElementById("PasswordInput");
  const inputValidationPassword = document.getElementById("ValidatePasswordInput");
  const btnValidation = document.getElementById("BtnValidation");

  if (!inputNom || !inputPreNom || !inputMail || !inputPassword ||
      !inputValidationPassword || !btnValidation) {
    return;
  }

  inputNom.addEventListener("input", validateForm);
  inputPreNom.addEventListener("input", validateForm);
  inputMail.addEventListener("input", validateForm);
  inputPassword.addEventListener("input", validateForm);
  inputValidationPassword.addEventListener("input", validateForm);

  validateForm();

  function validateForm() {
    const nomOk = validateRequired(inputNom);
    const prenomOk = validateRequired(inputPreNom);
    const mailOk = validateMail(inputMail);
    const passwordOk = validatePassword(inputPassword);
    const passwordConfirmOk = validateConfirmationPassword(inputPassword, inputValidationPassword);
    btnValidation.disabled = !(nomOk && prenomOk && mailOk && passwordOk && passwordConfirmOk);
  }

  function validateConfirmationPassword(inputPwd, inputConfirmPwd) {
    if (inputConfirmPwd.value !== "" && inputPwd.value === inputConfirmPwd.value) {
      inputConfirmPwd.classList.add("is-valid");
      inputConfirmPwd.classList.remove("is-invalid");
      return true;
    }

    inputConfirmPwd.classList.remove("is-valid");
    inputConfirmPwd.classList.add("is-invalid");
    return false;
  }

  function validateMail(input) {
    const emailRegex = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
    const email = input.value.trim();

    if (email.length <= 254 && emailRegex.test(email)) {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      return true;
    }

    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }

  function validatePassword(input) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
    if (passwordRegex.test(input.value)) {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      return true;
    }

    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }

  function validateRequired(input) {
    if (input.value.trim() !== "") {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      return true;
    }

    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
})();

