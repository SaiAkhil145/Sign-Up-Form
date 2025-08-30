const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const successMsg = document.getElementById("successMsg");
    const form = document.getElementById("signupForm");

    function validateEmail() {
      const value = emailInput.value;
      if (value.length <= 3 || !value.includes("@") || !value.includes(".")) {
        emailError.textContent = "Invalid email. Must be > 3 chars and include @ and .";
        successMsg.textContent = "";
        return false;
      } else {
        emailError.textContent = "";
        return true;
      }
    }

    function validatePassword() {
  const value = passwordInput.value.trim();

  if (value === "") {
    passwordError.textContent = "Password cannot be empty.";
    successMsg.textContent = "";
    return false;
  } else if (value.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters.";
    successMsg.textContent = "";
    return false;
  } else {
    passwordError.textContent = "";
    return true;
  }
}


    function checkAllGood() {
      if (validateEmail() && validatePassword()) {
        successMsg.textContent = "✅ All good to go!";
      }
    }

    emailInput.addEventListener("input", () => {
      validateEmail();
      checkAllGood();
    });

    passwordInput.addEventListener("input", () => {
      validatePassword();
      checkAllGood();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (validateEmail() && validatePassword()) {
        const confirmSignup = confirm("Are you sure you want to sign up?");
        if (confirmSignup) {
          alert("🎉 Successful Signup!");
          emailInput.value = "";
          passwordInput.value = "";
          emailError.textContent = "";
          passwordError.textContent = "";
          successMsg.textContent = "";
        } else {
          // reset form
          emailInput.value = "";
          passwordInput.value = "";
          emailError.textContent = "";
          passwordError.textContent = "";
          successMsg.textContent = "";
        }
      }
    });