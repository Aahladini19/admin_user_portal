const session = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
);

if (!session || session.role !== "Admin") {
    window.location.replace("login.html");
}
const API_URL = "http://localhost:3000/users";

const userForm = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const roleInput = document.getElementById("role");
const userTable = document.getElementById("userTable");
const totalUsers = document.getElementById("totalUsers");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

let editingId = null;

// GET: Fetch users from db.json
async function loadUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch users");
        }

        const users = await response.json();

        userTable.innerHTML = "";
        totalUsers.textContent = users.length;

        users.forEach(user => {
            const row = document.createElement("tr");

            [user.id, user.name, user.email, user.role]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => editUser(user));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => deleteUser(user.id));

            actionCell.append(editButton, deleteButton);
            row.appendChild(actionCell);

            userTable.appendChild(row);
        });

    } catch (error) {
        alert("Error connecting to JSON Server. Check whether it is running.");
        console.error(error);
    }
}

// POST: Add user / PUT: Update user
userForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        role: roleInput.value.trim()
    };

    if (!userData.name || !userData.email || !userData.role) {
        alert("Please fill all fields");
        return;
    }

    try {
        const url = editingId
            ? `${API_URL}/${editingId}`
            : API_URL;

        const method = editingId ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error("Save operation failed");
        }

        alert(editingId ? "User updated successfully!" : "User added successfully!");

        resetForm();
        loadUsers();

    } catch (error) {
        alert("Unable to save user");
        console.error(error);
    }
});

// EDIT: Load selected user into form
function editUser(user) {
    editingId = user.id;

    nameInput.value = user.name;
    emailInput.value = user.email;
    roleInput.value = user.role;

    submitBtn.textContent = "Update User";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// DELETE: Remove user from db.json
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("User deleted successfully!");

        if (editingId === id) {
            resetForm();
        }

        loadUsers();

    } catch (error) {
        alert("Unable to delete user");
        console.error(error);
    }
}

// Reset form
function resetForm() {
    userForm.reset();
    editingId = null;
    submitBtn.textContent = "Add User";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// Load data when page opens
loadUsers();
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
}