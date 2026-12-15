

const API_URL = "/employee";

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");

// GET: Fetch all employees from Flask
async function fetchEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch employees");
        }

        const employees = await response.json();

        displayEmployees(employees);

    } catch (error) {
        console.error("Error:", error);
        employeeList.textContent = "Unable to load employees.";
    }
}


// Display employees on frontend
function displayEmployees(employees) {
    employeeList.innerHTML = "";

    employees.forEach(employee => {
        const card = document.createElement("div");
        card.className = "employee-card";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = employee.name;

        const role = document.createElement("p");
        role.textContent = employee.role;

        details.appendChild(name);
        details.appendChild(role);

        // EDIT BUTTON
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.style.background = "#16a34a";

        editButton.addEventListener("click", async function () {
            const newName = prompt("Enter employee name:", employee.name);

            if (newName === null || !newName.trim()) return;

            const newRole = prompt("Enter employee role:", employee.role);

            if (newRole === null || !newRole.trim()) return;

            await updateEmployee(employee.id, newName.trim(), newRole.trim());
        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.background = "#dc2626";

        deleteButton.addEventListener("click", async function () {
            await deleteEmployee(employee.id);
        });

        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "10px";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(details);
        card.appendChild(actions);

        employeeList.appendChild(card);
    });
}


// POST: Add employee
async function addEmployee(name, role) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                role: role
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add employee");
        }

        alert("Employee added successfully!");

        await fetchEmployees();

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
}


// PUT: Update employee
async function updateEmployee(id, name, role) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                role: role
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update employee");
        }

        alert("Employee updated successfully!");

        await fetchEmployees();

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
}


// DELETE: Delete employee
async function deleteEmployee(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete employee");
        }

        alert("Employee deleted successfully!");

        await fetchEmployees();

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
}


// Handle Add Employee form
employeeForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value.trim();

    if (!name || !role) {
        alert("Please enter employee name and role");
        return;
    }

    await addEmployee(name, role);

    employeeForm.reset();
});


// Load employees when page opens
fetchEmployees();


