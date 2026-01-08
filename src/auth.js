const API = "http://localhost:5000/api/auth";

function showError(input, msg) {
  input.classList.add("error");
  input.nextElementSibling.textContent = msg;
}

function clearErrors(form) {
  form.querySelectorAll("input").forEach(i => i.classList.remove("error"));
  form.querySelectorAll(".error-text").forEach(e => (e.textContent = ""));
}

/* ✅ SINGLE SOURCE OF TRUTH */
function successRedirect() {
  localStorage.setItem("auth", "true");   // 🔥 THIS IS THE KEY
  window.location.href = "/";             // 🔥 GO TO REACT APP (NOT index.html)
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  /* ================= LOGIN ================= */
  if (loginForm) {
    loginForm.addEventListener("submit", async e => {
      e.preventDefault();
      clearErrors(loginForm);

      try {
        const res = await fetch(`${API}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: loginForm.email.value.trim(),
            password: loginForm.password.value
          })
        });

        const data = await res.json();

        if (!res.ok || data.msg !== "LOGIN_SUCCESS") {
          showError(loginForm.password, "Invalid email or password");
          return;
        }

        successRedirect();
      } catch (err) {
        showError(loginForm.password, "Server error. Try again.");
      }
    });
  }

  /* ================= SIGNUP ================= */
  if (signupForm) {
    signupForm.addEventListener("submit", async e => {
      e.preventDefault();
      clearErrors(signupForm);

      try {
        const res = await fetch(`${API}/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: signupForm.username.value.trim(),
            email: signupForm.email.value.trim(),
            password: signupForm.password.value
          })
        });

        const data = await res.json();

        if (!res.ok || data.msg !== "SIGNUP_SUCCESS") {
          showError(signupForm.email, "Account already exists");
          return;
        }

        successRedirect();
      } catch (err) {
        showError(signupForm.email, "Server error. Try again.");
      }
    });
  }
});
