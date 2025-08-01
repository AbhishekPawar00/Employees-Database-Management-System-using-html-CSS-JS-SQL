// LocalStorage for sign-up
document.getElementById("signupForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("signupUsername").value;
    const password = document.getElementById("signupPassword").value;

    localStorage.setItem("adminUsername", username);
    localStorage.setItem("adminPassword", password);

    alert("Sign up successful! Redirecting to login.");
    window.location.href = "index.html";
});

// LocalStorage for login
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const storedUsername = localStorage.getItem("adminUsername");
    const storedPassword = localStorage.getItem("adminPassword");

    if (username === storedUsername && password === storedPassword) {
        alert("Login successful! Redirecting to dashboard.");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials. Please try again.");
    }
});

//Dashbord
function addEmployee() {
    alert("Redirecting to Add Employee page...");
    // You can redirect to another HTML page if needed
    window.location.href = "add_employee.html";
}

function viewEmployees() {
    alert("Redirecting to View Employees page...");
    // You can redirect to another HTML page if needed
    window.location.href = "view_employees.html";
}
// Employee Registration
document.getElementById("employeeForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const empName = document.getElementById("empName").value;
    const empEmail = document.getElementById("empEmail").value;
    const empPosition = document.getElementById("empPosition").value;
    const empNo = document.getElementById("empNo").value;
    const empSalary = document.getElementById("empSalary").value;
    
    const employee = {
        name: empName,
        email: empEmail,
        phone: empNo,
        position: empPosition,
        salary: empSalary
    };

    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    employees.push(employee);
    localStorage.setItem("employees", JSON.stringify(employees));

    alert("Employee added successfully!");
    window.location.href = "dashboard.html";
});

// Display Employees in Table
window.onload = function () {
    const employeeTable = document.querySelector("#employeeTable tbody");
    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    employees.forEach((employee, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${employee.name}</td><td>${employee.email}</td><td>${employee.phone}</td><td>${employee.position}</td><td>${employee.salary}</td>
                         <td><button onclick="deleteEmployee(${index})">Delete</button></td>`;
        employeeTable.appendChild(row);
    });
};

// Delete Employee
function deleteEmployee(index) {
    const employees = JSON.parse(localStorage.getItem("employees"));
    employees.splice(index, 1); // Remove employee from array
    localStorage.setItem("employees", JSON.stringify(employees)); // Update localStorage

    alert("Employee deleted successfully!");
    window.location.reload(); // Reload the page to reflect changes
}

// Logout functionality
document.getElementById("logoutBtn")?.addEventListener("click", function () {
    window.location.href = "index.html"; // Redirect to login page
});
