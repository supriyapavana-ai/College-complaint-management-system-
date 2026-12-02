// CAMPUSCORE - COMPLAINT MANAGEMENT SYSTEM

// Load saved complaints
let complaints = [];

try {
    complaints = JSON.parse(
        localStorage.getItem("complaints")
    ) || [];
} catch (error) {
    complaints = [];
}


// Save complaints
function saveComplaints() {
    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}


// Get complaint counts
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


// Update Student Dashboard
function updateDashboard() {
    const counts = getComplaintCounts();

    document.getElementById("totalComplaints").textContent =
        counts.total;

    document.getElementById("pendingComplaints").textContent =
        counts.pending;

    document.getElementById("resolvedComplaints").textContent =
        counts.resolved;
}


// Submit Complaint
const complaintForm = document.getElementById("complaintForm");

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

    displayAdminComplaints();

    alert(
        "Complaint submitted successfully!\nYour Complaint ID is: "
        + complaint.id
    );

    complaintForm.reset();

});


// Track Complaint
function trackComplaint() {

    const id = document.getElementById("complaintId").value;

    const result = document.getElementById("trackingResult");

    if (!id) {
        result.textContent = "Please enter your Complaint ID.";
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


// Display Complaints in Admin Dashboard
function displayAdminComplaints() {

    const container = document.getElementById("adminComplaints");

    container.innerHTML = "";

    if (complaints.length === 0) {

        container.textContent = "No complaints to display yet.";

        return;
    }

    complaints.forEach(complaint => {

        const card = document.createElement("div");

        card.className = "admin-complaint-card";

        const title = document.createElement("h3");
        title.textContent = complaint.title;

        const student = document.createElement("p");
        student.textContent = "Student: " + complaint.studentName;

        const category = document.createElement("p");
        category.textContent = "Category: " + complaint.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + complaint.location;

        const status = document.createElement("p");
        status.textContent = "Status: " + complaint.status;

        const id = document.createElement("p");
        id.textContent = "Complaint ID: " + complaint.id;

        card.append(
            title,
            student,
            category,
            location,
            status,
            id
        );

        if (complaint.status === "Pending") {

            const button = document.createElement("button");

            button.textContent = "Mark as Resolved";

            button.onclick = function() {
                resolveComplaint(complaint.id);
            };

            card.appendChild(button);
        }

        container.appendChild(card);

    });
}


// Resolve Complaint
function resolveComplaint(id) {

    const complaint = complaints.find(
        c => c.id === id
    );

    if (complaint) {

        complaint.status = "Resolved";

        saveComplaints();

        updateDashboard();

        displayAdminComplaints();

        alert("Complaint marked as resolved!");

    }
}


// Load dashboard when page opens
updateDashboard();

displayAdminComplaints();

console.log("CampusCore loaded successfully!");
