document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/hotels')
        .then(res => res.json())
        .then(hotels => {
            const hotelSelect = document.getElementById('hotelSelect');
            hotels.forEach(hotel => {
                const option = document.createElement('option');
                option.value = hotel.id;
                option.textContent = hotel.name;
                hotelSelect.appendChild(option);
            });
        })
        .catch(err => console.error('Failed to load hotels', err));
});

document.getElementById('visitorForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const data = {
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value,
        checkin: document.getElementById('checkin').value,
        checkout: document.getElementById('checkout').value,
        adult: document.getElementById('adult').value,
        kid: document.getElementById('kid').value,
        mobile: document.getElementById('mobile').value,
        email: document.getElementById('email').value,
        special_request: document.getElementById('special_request').value,
        city: document.getElementById('city').value,
        aadhar_no: document.getElementById('aadhar_no').value,
        hotel_id: document.getElementById('hotelSelect').value
    };
    

    fetch('/api/visitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        const msg = document.getElementById('message');
        if (response.message) {
            msg.textContent = response.message;
            msg.style.color = 'green';
        } else {
            msg.textContent = 'Something went wrong';
            msg.style.color = 'red';
        }
    })
    .catch(err => {
        console.error('Visitor add error:', err);
        document.getElementById('message').textContent = 'Error adding visitor.';
    });
    setTimeout(() => {
        window.location.href = "scanner.html";
    },500);
});





