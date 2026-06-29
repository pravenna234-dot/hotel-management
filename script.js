// Elements-a select pannuvom
const bookingForm = document.getElementById('bookingForm');
const tableBody = document.getElementById('tableBody');
const sendBtn = document.getElementById('sendBtn');
const chatInput = document.getElementById('chatInput');
const chatWindow = document.getElementById('chatWindow');

// Browser refresh aanalum table data pogaama iruka idhu trigger aagum
document.addEventListener('DOMContentLoaded', displayBookings);

// ==========================================
// FORM SUBMISSION LOGIC (With Table & LocalStorage)
// ==========================================
if (bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Page refresh aaguratha thaduka

        // Input values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const roomType = document.getElementById('roomType').value;
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;

        // Object structure create pannuvom
        const newBooking = { fullName, email, roomType, checkIn, checkOut };

        // LocalStorage memory checking
        let bookings = localStorage.getItem('hotelBookings') ? JSON.parse(localStorage.getItem('hotelBookings')) : [];
        bookings.push(newBooking);

        // Memory update
        localStorage.setItem('hotelBookings', JSON.stringify(bookings));

        // Screen-la table row dynamic ah inject pannuvom
        addTableRow(newBooking);

        alert("Booking Details Table-il add seiyapatathu!");
        bookingForm.reset(); 
    });
}

function addTableRow(booking) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${booking.fullName}</td>
        <td>${booking.email}</td>
        <td>${booking.roomType}</td>
        <td>${booking.checkIn}</td>
        <td>${booking.checkOut}</td>
    `;
    tableBody.appendChild(row);
}

function displayBookings() {
    let bookings = localStorage.getItem('hotelBookings') ? JSON.parse(localStorage.getItem('hotelBookings')) : [];
    tableBody.innerHTML = ""; 
    bookings.forEach(booking => {
        addTableRow(booking);
    });
}

// ==========================================
// AI CHAT BOX LOGIC (Send & Reply)
// ==========================================
if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', handleChat);

    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleChat();
        }
    });
}

function handleChat() {
    const messageText = chatInput.value.trim();
    if (messageText === "") return; 

    // 1. User Message Display
    appendMessage(messageText, 'user');
    chatInput.value = ""; 

    // 2. AI Auto Response with 1 sec delay
    setTimeout(() => {
        const aiReply = getAIReply(messageText);
        appendMessage(aiReply, 'ai');
    }, 1000);
}

function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender === 'user' ? 'user-msg' : 'ai-msg');
    messageDiv.innerText = text;
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; 
}

function getAIReply(msg) {
    const lowerMsg = msg.toLowerCase();
    if (lowerMsg.includes('room') || lowerMsg.includes('feature')) {
        return "Engal hotel-il Deluxe, Luxury Suite, matrum Penthouse rooms kedaikum. Wifi, AC, TV ella vasadhigalum undu!";
    } else if (lowerMsg.includes('food') || lowerMsg.includes('sapadu')) {
        return "Engal hotel-il 24/7 complimentary breakfast matrum South Indian, Continental unavugal kedaikum!";
    } else if (lowerMsg.includes('hi') || lowerMsg.includes('hello')) {
        return "Hello! Ungaluku room features illa food patri theriyama? Kelunga, naan solren!";
    }
    return "Ungal kelvi puriyavillai. Rooms, Food, illa check-in details patri ketkalam!";
}