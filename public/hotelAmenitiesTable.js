document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/hotel-amenities-full')
        .then(res => res.json())
        .then(data => {
            const tableBody = document.querySelector('#hotelAmenitiesTable tbody');
            tableBody.innerHTML = '';

            data.forEach(item => {
                const row = document.createElement('tr');

                row.innerHTML = `
                    <td>${item.hotel_name}</td>
                    <td>${item.hotel_type || ''}</td>
                    <td>${item.hotel_address || ''}</td>
                    <td>${item.amenity_name}</td>
                `;

                tableBody.appendChild(row);
            });
        })
        .catch(err => {
            console.error('Error fetching hotel amenities:', err);
        });
});
