/* =========================================================
   MANAGEMENT MODULE (management.js)
   ---------------------------------------------------------
   Handles:
   ✔ Add/Edit/Delete Hostels
   ✔ Add/Edit/Delete Rooms
   ✔ Add/Delete Staff
   ========================================================= */

/* ---------------------------------------------------------
   1) HOSTEL MANAGEMENT (management-hostels.html)
   --------------------------------------------------------- */

function loadHostelManagement() {
  const container = document.getElementById("hostelList");
  const hostels = getHostels();
  container.innerHTML = "";

  hostels.forEach(h => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${h.name}</h3>
      <p><strong>City:</strong> ${h.city}</p>
      <p><strong>Address:</strong> ${h.address}</p>
      <p><strong>Phone:</strong> ${h.phone}</p>
      <p>${h.description}</p>

      <button class="btn" onclick="editHostel('${h.id}')">Edit</button>
      <button class="btn" style="background:#d9534f" onclick="deleteHostelBtn('${h.id}')">Delete</button>
    `;

    container.appendChild(card);
  });
}

function addNewHostel() {
  const h = {
    id: uid("h"),
    name: document.getElementById("hName").value,
    city: document.getElementById("hCity").value,
    address: document.getElementById("hAddress").value,
    phone: document.getElementById("hPhone").value,
    description: document.getElementById("hDesc").value,
    rooms: [],
  };

  if (!h.name || !h.city) {
    alert("Name and City are required!");
    return;
  }

  addHostel(h);
  alert("Hostel added successfully!");
  location.reload();
}

function editHostel(id) {
  const h = getHostelById(id);
  if (!h) return;

  const newName = prompt("Enter new hostel name", h.name);
  if (!newName) return;

  h.name = newName;
  updateHostel(h);
  alert("Hostel updated!");
  location.reload();
}

function deleteHostelBtn(id) {
  if (!confirm("Are you sure you want to delete this hostel?")) return;
  DB.hostels = DB.hostels.filter(h => h.id !== id);
  saveDB();
  alert("Hostel deleted!");
  location.reload();
}

/* ---------------------------------------------------------
   2) ROOM MANAGEMENT (management-rooms.html)
   --------------------------------------------------------- */

function loadRoomManagement() {
  const select = document.getElementById("selectHostel");
  const hostels = getHostels();

  hostels.forEach(h => {
    const opt = document.createElement("option");
    opt.value = h.id;
    opt.textContent = h.name;
    select.appendChild(opt);
  });

  displayRooms();
}

function displayRooms() {
  const hostelId = document.getElementById("selectHostel").value;
  const h = getHostelById(hostelId);
  const list = document.getElementById("roomList");

  list.innerHTML = "";
  if (!h) return;

  h.rooms.forEach(r => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>Room ${r.number}</h3>
      <p><strong>Capacity:</strong> ${r.capacity}</p>
      <p><strong>Occupied:</strong> ${r.occupied}</p>
      <p><strong>Fee:</strong> ₹${r.fee}</p>
      <p><strong>Furniture:</strong> ${r.furniture.join(', ')}</p>

      <button class="btn" onclick="editRoomAdmin('${h.id}', '${r.id}')">Edit</button>
      <button class="btn" style="background:#d9534f" onclick="deleteRoom('${h.id}', '${r.id}')">Delete</button>
    `;

    list.appendChild(div);
  });
}

function addNewRoom() {
  const hostelId = document.getElementById("selectHostel").value;
  const hostel = getHostelById(hostelId);

  const room = {
    id: uid("r"),
    number: document.getElementById("rNumber").value,
    capacity: Number(document.getElementById("rCapacity").value),
    fee: Number(document.getElementById("rFee").value),
    furniture: document.getElementById("rFurniture").value.split(",").map(x => x.trim()),
    occupied: 0,
  };

  hostel.rooms.push(room);
  updateHostel(hostel);
  alert("Room added!");
  location.reload();
}

function editRoomAdmin(hostelId, roomId) {
  const hostel = getHostelById(hostelId);
  const room = hostel.rooms.find(r => r.id === roomId);

  const newCap = prompt("New Capacity", room.capacity);
  const newFee = prompt("New Fee", room.fee);
  const newFurn = prompt("Furniture (comma separated)", room.furniture.join(", "));

  room.capacity = Number(newCap);
  room.fee = Number(newFee);
  room.furniture = newFurn.split(",").map(x => x.trim());

  updateRoom(hostelId, room);
  alert("Room updated!");
  location.reload();
}

function deleteRoom(hostelId, roomId) {
  if (!confirm("Delete room?")) return;

  const hostel = getHostelById(hostelId);
  hostel.rooms = hostel.rooms.filter(r => r.id !== roomId);

  updateHostel(hostel);
  alert("Room deleted!");
  location.reload();
}

/* ---------------------------------------------------------
   3) STAFF MANAGEMENT (management-staff.html)
   --------------------------------------------------------- */

function loadStaffManagement() {
  const hostelSelect = document.getElementById("sHostel");
  const hostels = getHostels();

  hostels.forEach(h => {
    const opt = document.createElement("option");
    opt.value = h.id;
    opt.textContent = h.name;
    hostelSelect.appendChild(opt);
  });

  displayStaff();
}

function addNewStaff() {
  const s = {
    id: uid("s"),
    empId: document.getElementById("sEmpId").value,
    name: document.getElementById("sName").value,
    phone: document.getElementById("sPhone").value,
    role: document.getElementById("sRole").value,
    assignedHostel: document.getElementById("sHostel").value,
    assignedRoom: document.getElementById("sRoom").value,
    salary: Number(document.getElementById("sSalary").value),
  };

  if (!s.empId || !s.name) {
    alert("Employee ID and Name required!");
    return;
  }

  addStaff(s);
  alert("Staff registered!");
  location.reload();
}

function displayStaff() {
  const list = document.getElementById("staffList");
  const staff = getStaff();

  list.innerHTML = "";

  staff.forEach(s => {
    const div = document.createElement("div");
    div.className = "card";

    const hostel = getHostelById(s.assignedHostel);

    div.innerHTML = `
      <h3>${s.name}</h3>
      <p><strong>Emp ID:</strong> ${s.empId}</p>
      <p><strong>Role:</strong> ${s.role}</p>
      <p><strong>Phone:</strong> ${s.phone}</p>
      <p><strong>Hostel:</strong> ${hostel ? hostel.name : 'N/A'}</p>
      <p><strong>Room:</strong> ${s.assignedRoom || 'N/A'}</p>
      <p><strong>Salary:</strong> ₹${s.salary}</p>

      <button class="btn" style="background:#d9534f" onclick="deleteStaff('${s.id}')">Remove</button>
    `;

    list.appendChild(div);
  });
}

function deleteStaff(id) {
  if (!confirm("Are you sure you want to remove this staff?")) return;
  DB.staff = DB.staff.filter(s => s.id !== id);
  saveDB();
  alert("Staff removed!");
  location.reload();
}
