const rooms = [
    { id: 'deluxe', name: 'Deluxe Suite', price: 250, img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=200' },
    { id: 'premier', name: 'Premier Event Hall', price: 1200, img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=200' }
];

let selectedRoom = null;

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkIn').min = today;
document.getElementById('checkOut').min = today;

// Date Range Logic
document.querySelectorAll('.date-field').forEach(field => {
    field.addEventListener('change', () => {
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const errorMsg = document.getElementById('dateError');

        if (checkIn && checkOut) {
            if (new Date(checkOut) <= new Date(checkIn)) {
                errorMsg.style.display = 'block';
                document.getElementById('roomList').innerHTML = "";
            } else {
                errorMsg.style.display = 'none';
                renderRooms();
            }
        }
    });
});

function renderRooms() {
    const list = document.getElementById('roomList');
    list.innerHTML = `<h4>Available for your dates:</h4>` + rooms.map(room => `
        <div class="room-card" onclick="selectRoom(this, '${room.name}')">
            <img src="${room.img}" style="width:80px; height:60px; border-radius:5px; object-fit:cover;">
            <div>
                <strong>${room.name}</strong>
                <p>$${room.price}/night</p>
            </div>
        </div>
    `).join('');
}

function selectRoom(el, name) {
    document.querySelectorAll('.room-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    selectedRoom = name;
}

// Form Validation Logic
const form = document.getElementById('bookingForm');

const validators = {
    fullName: (val) => val.length > 2,
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    phone: (val) => /^\d{10}$/.test(val)
};

form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
        if (validators[input.id](input.value)) {
            input.classList.remove('invalid');
        } else {
            input.classList.add('invalid');
        }
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const checkIn = document.getElementById('checkIn').value;
    const isNameValid = validators.fullName(document.getElementById('fullName').value);
    const isEmailValid = validators.email(document.getElementById('email').value);
    const isPhoneValid = validators.phone(document.getElementById('phone').value);

    if (!checkIn || !selectedRoom) {
        alert("Please select dates and a room first!");
        return;
    }

    if (isNameValid && isEmailValid && isPhoneValid) {
        showSuccess();
    } else {
        alert("Please fix the errors in the form.");
    }
});

function showSuccess() {
    const name = document.getElementById('fullName').value;
    document.getElementById('summaryText').innerText = `Thank you, ${name}! Your stay at ${selectedRoom} has been reserved.`;
    document.getElementById('successModal').style.display = 'flex';
}