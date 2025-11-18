/* =========================================================
   DATABASE MODULE (db.js)
   ---------------------------------------------------------
   This file stores all application data in localStorage.
   It works like a mini backend.
   Every page will import this file before using data.
   ========================================================= */

// Master Database Object
const DB = {
    hostels: [],
    students: [],
    staff: [],
};

// Generate unique IDs
function uid(prefix = "id") {
    return prefix + Math.random().toString(36).substr(2, 9);
}

/* =========================================================
   SAVE + LOAD from localStorage
   ========================================================= */

function saveDB() {
    localStorage.setItem("hostel_management_db", JSON.stringify(DB));
}

function loadDB() {
    const saved = localStorage.getItem("hostel_management_db");
    if (saved) {
        const parsed = JSON.parse(saved);
        DB.hostels = parsed.hostels || [];
        DB.students = parsed.students || [];
        DB.staff = parsed.staff || [];
        return;
    }

    // If first time use → Seed sample data
    seedSampleData();
}

/* =========================================================
   SEED SAMPLE DATA (only first time)
   ========================================================= */

function seedSampleData() {

    DB.hostels = [
        {
            id: uid("h"),
            name: "Olive Green Boys Hostel",
            city: "Delhi",
            address: "Block C, Green Avenue",
            phone: "9876543210",
            description: "Calm environment with study hall.",
            rooms: [
                { id: uid("r"), number: "101", capacity: 2, occupied: 1, fee: 4200, furniture: ["Bed", "Cupboard", "Study Table"] },
                { id: uid("r"), number: "102", capacity: 3, occupied: 2, fee: 3800, furniture: ["Bed", "Table", "Fan"] },
            ],
        },
        {
            id: uid("h"),
            name: "Cream Valley Girls Hostel",
            city: "Lucknow",
            address: "Sector 14, Near Lake View",
            phone: "9000011122",
            description: "Secure hostel with mess and warden.",
            rooms: [
                { id: uid("r"), number: "A1", capacity: 1, occupied: 0, fee: 6000, furniture: ["Bed", "Desk"] },
                { id: uid("r"), number: "A2", capacity: 2, occupied: 1, fee: 4500, furniture: ["Bed", "Cupboard", "Fan"] },
            ],
        },
    ];

    DB.staff = [
        {
            id: uid("s"),
            empId: "EMP1001",
            name: "Ramesh Kumar",
            role: "Warden",
            assignedHostel: DB.hostels[0].id,
            assignedRoom: "101",
            salary: 18000,
            phone: "9112233445",
        },
        {
            id: uid("s"),
            empId: "EMP1002",
            name: "Anita Sharma",
            role: "Caretaker",
            assignedHostel: DB.hostels[1].id,
            assignedRoom: "A2",
            salary: 15000,
            phone: "9112233999",
        },
    ];

    DB.students = [
        {
            id: uid("st"),
            name: "Aman Verma",
            roll: "ST20",
            hostelId: DB.hostels[0].id,
            roomNo: "101",
        },
    ];

    saveDB();
}

/* =========================================================
   GETTERS
   ========================================================= */

function getHostels() {
    return DB.hostels;
}

function getHostelById(id) {
    return DB.hostels.find(h => h.id === id);
}

function getStudents() {
    return DB.students;
}

function getStaff() {
    return DB.staff;
}

/* =========================================================
   SAVE FUNCTIONS
   ========================================================= */

function addStudent(student) {
    DB.students.push(student);
    saveDB();
}

function addStaff(staff) {
    DB.staff.push(staff);
    saveDB();
}

function addHostel(hostel) {
    DB.hostels.push(hostel);
    saveDB();
}

function updateHostel(updated) {
    const index = DB.hostels.findIndex(h => h.id === updated.id);
    if (index !== -1) DB.hostels[index] = updated;
    saveDB();
}

function updateRoom(hostelId, roomObj) {
    const hostel = getHostelById(hostelId);
    if (!hostel) return;

    const index = hostel.rooms.findIndex(r => r.id === roomObj.id);
    if (index !== -1) hostel.rooms[index] = roomObj;

    saveDB();
}

/* =========================================================
   LOAD DB on import
   ========================================================= */

loadDB();

// Now DB is ready for all pages.
