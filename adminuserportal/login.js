
const ADMIN_URL = "http://localhost:3000/admins";
const USER_URL = "http://localhost:3000/users";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.textContent = "Checking login...";

    try {

        // Check Admin
        const adminResponse = await fetch(ADMIN_URL);
        const admins = await adminResponse.json();

        const admin = admins.find(account =>
            account.email === email &&
            account.password === password
        );

        if (admin) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                id: admin.id,
                email: admin.email,
                role: "Admin"
            }));

            window.location.href = "admin.html";
            return;
        }

        // Check User
        const userResponse = await fetch(USER_URL);
        const users = await userResponse.json();

        const user = users.find(account =>
            account.email === email &&
            account.password === password
        );

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                id: user.id,
                email: user.email,
                name: user.name,
                role: "User"
            }));

            window.location.href = "user.html";
            return;
        }

        message.textContent = "Invalid email or password!";
        message.style.color = "red";

    } catch (error) {

        message.textContent = "Server connection failed!";
        message.style.color = "red";

        console.error(error);
    }

});
