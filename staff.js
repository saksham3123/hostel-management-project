/* =========================================================
   STAFF MODULE (staff.js)
   ---------------------------------------------------------
   Handles:
   ✔ Loading staff dashboard details
   ✔ Showing assigned hostel
   ✔ Showing assigned work room
   ✔ Listing students in assigned room
   ========================================================= */

/* ---------------------------------------------------------
   LOAD STAFF DASHBOARD (staff-dashboard.html)
   --------------------------------------------------------- */

function loadStaffDashboard() {
    const session = JSON.parse(localStorage.getItem("session"));
    if (!session) return;

    const staffList = getStaff();
    const staff = staffList.find(s => s.name === session.username);

    if (!staff) {
        document.getElementById("assignedHostel").textContent = "Not assigned";
        document.getElementById("assignedRoom").textContent = "Not assigned";
        return;
    }

    const hostel = getHostelById(staff.assignedHostel);

    document.getElementById("assignedHostel").textContent = hostel ? hostel.name : "Not assigned";
    document.getElementById("assignedRoom").textContent = staff.assignedRoom || "Not assigned";
}

/* ---------------------------------------------------------
   LOAD STAFF ROOM DETAILS (staff-rooms.html)
   --------------------------------------------------------- */

function loadStaffRooms() {
    const session = JSON.parse(localStorage.getItem("session"));
    if (!session) return;

    const staffList = getStaff();
    const staff = staffList.find(s => s.name === session.username);

    const container = document.getElementById("roomDetails");

    if (!staff) {
        container.innerHTML = `<p>No staff record found.</p>`;
        return;
    }

    const hostel = getHostelById(staff.assignedHostel);
    if (!hostel) {
        container.innerHTML = `<p>Assigned hostel not found.</p>`;
        return;
    }

    document.getElementById("staffHostelName").textContent = hostel.name;

    const room = hostel.rooms.find(r => r.number === staff.assignedRoom);

    if (!room) {
        container.innerHTML = `<p>Assigned room not found.</p>`;
        return;
    }

    const students = getStudents().filter(s => s.roomNo === room.number && s.hostelId === hostel.id);

    container.innerHTML = `
        <h3>Room ${room.number}</h3>
        <p><strong>Capacity:</strong> ${room.capacity}</p>
        <p><strong>Occupied:</strong> ${room.occupied}</p>
        <p><strong>Furniture:</strong> ${room.furniture.join(", ")}</p>

        <h3>Students in this Room:</h3>
        ${students.length === 0 ? `<p>No students assigned.</p>` : students.map(s => `
            <p>• ${s.name} (${s.roll})</p>
        `).join("")}
    `;
}
