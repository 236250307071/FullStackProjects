document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/hotel-amenity-dropdowns')
        .then(res => res.json())
        .then(data => {
            console.log("dropdown data:", data);
            const hotelSelect = document.getElementById('hotelSelect');
            const amenitySelect = document.getElementById('amenitySelect');

            data.hotels.forEach(hotel => {
                const option = document.createElement('option');
                option.value = hotel.id;
                option.textContent = hotel.name;
                hotelSelect.appendChild(option);
            });

            data.amenities.forEach(amenity => {
                const option = document.createElement('option');
                option.value = amenity.id;
                option.textContent = amenity.name;
                amenitySelect.appendChild(option);
            });
        })
        .catch(err => console.error('Error loading dropdowns:', err));
});

document.getElementById('addAmenityForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const hotel_id = document.getElementById('hotelSelect').value;
    const amenity_id = document.getElementById('amenitySelect').value;

    fetch('/api/hotel-amenity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hotel_id, amenity_id })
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
        document.getElementById('message').textContent = 'Error adding hotel amenity.';
        console.error('Add error:', err);
    });
});
