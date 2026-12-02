// College Complaint Management System

// Get saved complaints from local storage
let complaints = JSON.parse(
    localStorage.getItem("complaints")
) || [];

// Save complaints
function saveComplaints() {
    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}

// Submit a new complaint
function addComplaint(title, description, category, location) {

    const complaint = {
        id: Date.now(),
        title: title,
        description: description,
        category: category,
        location: location,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    complaints.push(complaint);

    saveComplaints();

    alert("Your complaint has been submitted successfully!");
}

// Count complaints by status
function getComplaintCounts() {

    return {
        total: complaints.length,

        pending: complaints.filter(
            c => c.status === "Pending"
        ).length,

        resolved: complaints.filter(
            c => c.status === "Resolved"
        ).length
    };
}

console.log("Complaint Management System loaded!");
// Handle complaint form submission

const complaintForm = document.getElementById("complaintForm");

if (complaintForm) {

    complaintForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const complaint = {
            id: Date.now(),

            studentName: document.getElementById("studentName").value,
            usn: document.getElementById("usn").value,
            department: document.getElementById("department").value,
            category: document.getElementById("category").value,
            location: document.getElementById("location").value,
            title: document.getElementById("title").value,
            description: document.getElementById("description").value,

            status: "Pending",
            date: new Date().toLocaleDateString()
        };

        complaints.push(complaint);
saveComplaints();
updateDashboard();

alert("Complaint submitted! Your ID is: " + complaint.id);
        complaintForm.reset();

    });

        }
// Track Complaint

function trackComplaint() {

    const id = document.getElementById("complaintId").value;

    const result = document.getElementById("trackingResult");

    if (!id) {
        result.textContent = "Please enter a complaint ID.";
        return;
    }

    const complaint = complaints.find(
        c => String(c.id) === String(id)
    );

    if (complaint) {

        result.textContent =
            "Complaint: " + complaint.title +
            " | Status: " + complaint.status +
            " | Date: " + complaint.date;

    } else {

        result.textContent = "Complaint ID not found.";

    }
    }
function updateDashboard() {
    const counts = getComplaintCounts();

    document.getElementById("totalComplaints").textContent = counts.total;
    document.getElementById("pendingComplaints").textContent = counts.pending;
    document.getElementById("resolvedComplaints").textContent = counts.resolved;
}

updateDashboard();
function displayAdminComplaints() {
    const container = document.getElementById("adminComplaints");

    if (!container) return;

    container.innerHTML = "";

    if (complaints.length === 0) {
        container.textContent = "No complaints to display yet.";
        return;
    }

    complaints.forEach(complaint => {
        const card = document.createElement("div");
        card.className = "admin-complaint-card";

        card.innerHTML = `
            <h3>${complaint.title}</h3>
            <p>Category: ${complaint.category}</p>
            <p>Location: ${complaint.location}</p>
            <p>Status: ${complaint.status}</p>
<p>Complaint ID: ${complaint.id}</p>

<button onclick="resolveComplaint(${complaint.id})">
    Mark as Resolved
</button>
        `;

        container.appendChild(card);
    });
}

displayAdminComplaints();
function resolveComplaint(id) {
    const complaint = complaints.find(c => c.id === id);

    if (complaint) {
        complaint.status = "Resolved";
        saveComplaints();
        updateDashboard();
        displayAdminComplaints();

        alert("Complaint marked as resolved!");
    }
}
