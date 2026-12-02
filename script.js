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

        alert("Complaint submitted successfully!");

        complaintForm.reset();

    });

        }
