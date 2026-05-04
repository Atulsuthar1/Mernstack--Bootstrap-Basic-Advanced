const form = document.getElementById("customerForm");
const tableBody = document.querySelector("#dataTable tbody");
const successMsg = document.getElementById("successMsg");
const noData = document.getElementById("noData");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name");
    let phone = document.getElementById("phone");
    let email = document.getElementById("email");
    let vehicle = document.getElementById("vehicle");
    let complaint = document.getElementById("complaint");

    let valid = true;

    clearErrors();

    // Name
    if (name.value.trim() === "") {
        showError(name, "Name required");
        valid = false;
    }

    // Phone
    if (!/^\d{10}$/.test(phone.value)) {
        showError(phone, "Phone must be 10 digits");
        valid = false;
    }

    // Email
    if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        showError(email, "Invalid email");
        valid = false;
    }

    // Vehicle
    if (vehicle.value.trim() === "") {
        showError(vehicle, "Vehicle required");
        valid = false;
    }

    // Complaint
    if (complaint.value.trim() === "") {
        showError(complaint, "Complaint required");
        valid = false;
    }

    if (valid) {
        let data = {
            name: name.value,
            phone: phone.value,
            email: email.value,
            vehicle: vehicle.value,
            complaint: complaint.value
        };

        let submissions = JSON.parse(localStorage.getItem("data")) || [];
        submissions.push(data);
        localStorage.setItem("data", JSON.stringify(submissions));

        successMsg.textContent = "Data saved successfully!";
        form.reset();
        loadData();
    }
});

function showError(input, msg) {
    input.nextElementSibling.textContent = msg;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
}

function loadData() {
    let submissions = JSON.parse(localStorage.getItem("data")) || [];
    tableBody.innerHTML = "";

    if (submissions.length === 0) {
        noData.textContent = "No data available";
        return;
    }

    noData.textContent = "";

    submissions.forEach(item => {
        let row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.phone}</td>
        <td>${item.email}</td>
        <td>${item.vehicle}</td>
        <td>${item.complaint}</td>
      </tr>
    `;
        tableBody.innerHTML += row;
    });
}

// Load on page start
loadData();