document.addEventListener('DOMContentLoaded', () => {
  fetch('/api/hotels/hotels')   
    .then(res => res.json())
    .then(data => {
        console.log('received data:', data);  
    if (!Array.isArray(data)) {
      throw new Error('Expected array but got ' + typeof data);
    }
      const tbody = document.querySelector('#data-table tbody');
      tbody.innerHTML = '';

      data.forEach(row => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
          <td>${row.hotel_name}</td>
          <td>${row.hotel_type || ''}</td>
          <td>
            ${row.hotel_img 
              ? `<img src="../uploads/${row.hotel_img}" width="100" alt="Hotel Image" />` 
              : 'No image'}
          </td>
          <td>${row.hotel_address}</td>
          <td>${row.room_type || '—'}</td>
          <td>
            ${row.room_img 
              ? `<img src="../uploads/${row.room_img}" width="100" alt="Room Image" />` 
              : '—'}
          </td>
          <td>${row.room_price != null ? row.room_price : '—'}</td>
          <td>${row.room_tax != null ? row.room_tax : '—'}</td>
        `;

        tbody.appendChild(tr);
      });
    })
    .catch(err => console.error('Error loading data:', err));
});
