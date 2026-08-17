
window.addEventListener('DOMContentLoaded', () => {
  const placeSelect = document.getElementById('place_id');
  const catSelect = document.getElementById('cat_id');
  const hotelForm = document.getElementById('hotelForm');
  const imgInput = document.getElementById('img');
  const imgPreview = document.getElementById('imgPreview');

  
  fetch('/api/hotels/form-data')
    .then(res => res.json())
    .then(data => {
      console.log(data)
      data.places.forEach(place => {
        const option = document.createElement('option');
        option.value = place.id;
        option.textContent = place.name;
        placeSelect.appendChild(option);
      });

      
      data.cats.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.cat_name; 
        catSelect.appendChild(option);
      });
    })
    .catch(err => {
      console.error('Error fetching form data:', err);
      alert('Failed to load dropdown data.');
    });

  
  imgInput.addEventListener('change', () => {
    const file = imgInput.files[0];
    if (!file) {
      imgPreview.src = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = e => {
      imgPreview.src = e.target.result;
      imgPreview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  });

  
  hotelForm.addEventListener('submit', e => {
    e.preventDefault();

    const formData = new FormData(hotelForm);

    fetch('/api/hotels', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        alert('Hotel added successfully!');
        hotelForm.reset();
        imgPreview.src = '';
        imgPreview.style.display = 'none';
      })
      .catch(err => {
        console.error('Error adding hotel:', err);
        alert('Failed to add hotel.');
      });
  });
});
