/* =========================================================
   STUDENT MODULE (student.js)
   ---------------------------------------------------------
   Handles:
   ✔ Loading all hostels for students
   ✔ Showing rooms for a selected hostel
   ✔ Passing selected hostel/room to booking page
   ========================================================= */

/* ---------------------------------------------------------
   LOAD HOSTELS FOR student-hostels.html
   --------------------------------------------------------- */

function loadHostels() {
    const list = document.getElementById("hostelList");
    const hostels = getHostels();

    list.innerHTML = "";

    hostels.forEach(h => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <h3>${h.name}</h3>
            <p><strong>City:</strong> ${h.city}</p>
            <p><strong>Address:</strong> ${h.address}</p>
            <p><strong>Phone:</strong> ${h.phone}</p>
            <p>${h.description}</p>
            <a href="student-booking.html?hostel=${h.id}" class="btn">View Rooms</a>
        `;

        list.appendChild(div);
    });
}

/* ---------------------------------------------------------
   LOAD ROOMS FOR student-booking.html
   --------------------------------------------------------- */

function loadBookingPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const hostelId = urlParams.get("hostel");

    if (!hostelId) return;

    const hostel = getHostelById(hostelId);
    const container = document.getElementById("bookingContainer");

    if (!hostel) {
        container.innerHTML = `<p>Hostel not found.</p>`;
        return;
    }

    document.getElementById("hostelName").textContent = hostel.name;

    hostel.rooms.forEach(room => {
        const card = document.createElement("div");
        card.className = "card";

        const vacant = room.capacity - room.occupied;
        const status = vacant > 0 ? `${vacant} beds available` : "Full";

        card.innerHTML = `
            <h3>Room ${room.number}</h3>
            <p><strong>Capacity:</strong> ${room.capacity}</p>
            <p><strong>Occupied:</strong> ${room.occupied}</p>
            <p><strong>Fee:</strong> ₹${room.fee}</p>
            <p><strong>Furniture:</strong> ${room.furniture.join(", ")}</p>
            <p><strong>Status:</strong> ${status}</p>
            ${vacant > 0 ? `<button class="btn" onclick="bookRoom('${hostel.id}', '${room.number}')">Book Room</button>` : ""}
        `;

        container.appendChild(card);
    });
}

/* ---------------------------------------------------------
   BOOK A ROOM (Student action)
   --------------------------------------------------------- */

function bookRoom(hostelId, roomNo) {
    const session = JSON.parse(localStorage.getItem("session"));

    if (!session) {
        alert("Please login first.");
        return;
    }

    const student = {
        id: uid("st"),
        name: session.username,
        roll: "N/A", // You can add roll input later
        hostelId: hostelId,
        roomNo: roomNo,
    };

    addStudent(student);

    alert("Room booked successfully!");
    window.location.href = "student-dashboard.html";
}
