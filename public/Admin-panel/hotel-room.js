document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/dropdown-data')
        .then(res => res.json())
        .then(data => {
            const hotelSelect = document.getElementById('hotelSelect');
            const roomSelect = document.getElementById('roomSelect');

            data.hotels.forEach(hotel => {
                const option = document.createElement('option');
                option.value = hotel.id;
                option.textContent = hotel.name;
                hotelSelect.appendChild(option);
            });

            data.rooms.forEach(room => {
                const option = document.createElement('option');
                option.value = room.id;
                option.textContent = room.type;
                roomSelect.appendChild(option);
            });
        })
        .catch(err => console.error('Error loading dropdowns:', err));
});

document.getElementById('addForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const hotel_id = document.getElementById('hotelSelect').value;
    const room_id = document.getElementById('roomSelect').value;

    fetch('/api/hotel-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hotel_id, room_id })
    })
        .then(res => res.json())
        .then(data => {
            const msg = document.getElementById('message');
            if (data.message) {
                msg.textContent = data.message;
                msg.style.color = 'green';
            } else {
                msg.textContent = 'Something went wrong.';
                msg.style.color = 'red';
            }
        })
        .catch(err => {
            document.getElementById('message').textContent = 'Error adding hotel room.';
            console.error('Add error:', err);
        });
});
