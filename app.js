const registerForm = document.getElementById('registerForm');
const registerMessage = document.getElementById('registerMessage');

const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

const loadRoomsBtn = document.getElementById('loadRooms');
const roomList = document.getElementById('roomList');

const addRoomForm = document.getElementById('addRoomForm');
const addRoomMessage = document.getElementById('addRoomMessage');

let authToken = '';

// ---Register--

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('https://hotel-management-rest-api-rf9a.vercel.app/S', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstName, lastName, username, password }),
        });
        const data = await response.json();
        registerMessage.textContent = data.message || 'Registration successful!';
    } catch (error) {
        registerMessage.textContent = 'Registration failed. Please try again.';
    }
});

// ---Login--
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch('https://hotel-management-rest-api-rf9a.vercel.app/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });
        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            loginMessage.textContent = 'Login successful!';
        } else {
            loginMessage.textContent = data.message || 'Login failed. Please try again.';
        }
    } catch (error) {
        loginMessage.textContent = 'Login failed. Please try again.';
    }
});

// ---Load Rooms--
loadRoomsBtn.addEventListener('click', async () => {
    if (!authToken) {
        alert('Please log in first.');
        return;
    }

    try {
        const response = await fetch('https://hotel-management-rest-api-rf9a.vercel.app/', {
            headers: {'Authorization': `Bearer ${authToken}` },
        });
        const rooms = await response.json();
        roomList.innerHTML = '';

        rooms.forEach(room => {
            const li = document.createElement('li');
            li.textContent = `Room ${room.number} - ${room.type} - $${room.price} - ${room.available ? 'Available' : 'Booked'}`;

            const actions = document.createElement('div');
            actions.classList.add('room-actions');

            //Update Button
            const updateBtn = document.createElement('button');
            updateBtn.textContent = 'Update';
            updateBtn.onclick = () => updateRoom(room.id);

            //Delete Button
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteRoom(room.id);

            //Toggle Status Button
            const toggleBtn = document.createElement('button');
            toggleBtn.textContent = room.available ? 'Book' : 'Make Available';
            toggleBtn.onclick = () => toggleRoomStatus(room.id, !room.available);

            actions.append(updateBtn, deleteBtn, toggleBtn);
            li.appendChild(actions);

            roomList.appendChild(li);
        });
    } catch (error) {
        alert('Failed to load rooms. Please try again.');
    }
});

    // ---Add Room--
    addRoomForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('roomName').value;
    if (!authToken) {
        alert('Please log in first.');
        return;
    }

    try {
        const number = document.getElementById('roomNumber').value;
        const type = document.getElementById('roomType').value;
        const price = document.getElementById('roomPrice').value;

        const response = await fetch('https://hotel-management-rest-api-rf9a.vercel.app/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ number, type, price }),
        });
        const data = await response.json();
        addRoomMessage.textContent = data.message || 'Room added successfully!';
        addRoomForm.reset();
    } catch (error) {
        addRoomMessage.textContent = 'Failed to add room. Please try again.';
    }
    });

    // Update Room
    async function updateRoom(roomId) {
    const newType = prompt('Enter new room type:');
    if (!newType) return;

    try {
        const response = await fetch(`https://hotel-management-rest-api-rf9a.vercel.app/rooms/${roomId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ type: newType }),
        });
        loadRoomsBtn.click();
    } catch (error) {
        alert('Failed to update room. Please try again.');
    }
    }

    // Delete Room
    async function deleteRoom(roomId) {
    try {
        const response = await fetch(`https://hotel-management-rest-api-rf9a.vercel.app/rooms/${roomId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` },
        });
        loadRoomsBtn.click();
    } catch (error) {
        alert('Failed to delete room. Please try again.');
    }
    }

    // Toggle Room Status
    async function toggleRoomStatus(roomId, newStatus) {
    try {
        const response = await fetch(`https://hotel-management-rest-api-rf9a.vercel.app//rooms/${roomId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ available: newStatus }),
        });
        loadRoomsBtn.click();
    }
    catch (error) {
        alert('Failed to update room status. Please try again.');
    }
    }