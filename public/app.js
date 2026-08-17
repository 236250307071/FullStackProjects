document.getElementById('generateBtn').addEventListener('click', () => {
  fetch('http://localhost:3000/api/qr/generate')
    .then(res => res.json())
    .then(data => {
      const div = document.getElementById('qrOutput');
      div.innerHTML = `
        <p><strong>Scan this QR Code:</strong></p>
        <img src="${data.qr}" alt="QR Code" />
        <p>Click After Scanning The Code : <a href="${data.link}" target="_blank">${data.link}</a></p>
      `;
    })
    .catch(err => {
      alert('QR generation failed');
      console.error(err);
    });
});
