const session = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
);

if (!session || session.role !== "User") {
    window.location.replace("login.html");
}
const API_URL = "http://localhost:3000/users";

const userTable = document.getElementById("userTable");
const totalUsers = document.getElementById("totalUsers");
const searchInput = document.getElementById("searchInput");
const refreshBtn = document.getElementById("refreshBtn");
const message = document.getElementById("message");

let allUsers = [];

// GET: Fetch data from db.json
async function loadUsers() {
    try {
        message.textContent = "Loading users...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        allUsers = await response.json();

        totalUsers.textContent = allUsers.length;

        displayUsers(allUsers);

        message.textContent = "";

    } catch (error) {
        message.textContent =
            "Unable to connect to server. Please try again.";

        console.error(error);
    }
}

// Display users in table
function displayUsers(users) {

    userTable.innerHTML = "";

    if (users.length === 0) {
        userTable.innerHTML = `
            <tr>
                <td colspan="4">No users found</td>
            </tr>
        `;
        return;
    }

    users.forEach(user => {

        const row = document.createElement("tr");

        [user.id, user.name, user.email, user.role]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        userTable.appendChild(row);
    });
}

// Search users
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user =>
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
});

// Refresh button
refreshBtn.addEventListener("click", loadUsers);

// Load data when page opens
loadUsers();
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
}