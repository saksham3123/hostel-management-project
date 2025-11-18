/* =========================================================
   AUTHENTICATION MODULE (auth.js)
   ---------------------------------------------------------
   Handles:
   ✔ Login
   ✔ Role selection (Student / Staff / Management)
   ✔ Redirect to correct dashboard
   ✔ Protect pages from direct access
   ✔ Logout
   ========================================================= */

/* =========================================================
   LOGIN HANDLER (index.html)
   ========================================================= */

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value.trim();
        let role = document.getElementById("role").value;

        // For now we allow ANY username/password
        if (username === "" || password === "") {
            alert("Please enter both username and password.");
            return;
        }

        // Save session
        const session = {
            username: username,
            role: role,
            loggedIn: true,
        };

        localStorage.setItem("session", JSON.stringify(session));

        // Redirect based on role
        if (role === "student") {
            window.location.href = "student-dashboard.html";
        } else if (role === "staff") {
            window.location.href = "staff-dashboard.html";
        } else if (role === "management") {
            window.location.href = "management-dashboard.html";
        }
    });
}

/* =========================================================
   PAGE ACCESS PROTECTION
   ========================================================= */

function requireRole(allowedRoles) {
    const session = JSON.parse(localStorage.getItem("session"));

    if (!session || !session.loggedIn) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    if (!allowedRoles.includes(session.role)) {
        alert("Unauthorized access.");
        window.location.href = "index.html";
        return;
    }

    // Show username on pages
    const userLabel = document.getElementById("loggedUser");
    if (userLabel) userLabel.textContent = session.username + " (" + session.role + ")";
}

/* =========================================================
   LOGOUT FUNCTION
   ========================================================= */

function logout() {
    localStorage.removeItem("session");
    window.location.href = "index.html";
}
