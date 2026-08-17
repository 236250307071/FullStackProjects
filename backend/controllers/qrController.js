// const QRCode = require("qrcode");
// const model = require("../models/qrModels");

// exports.generate = (req, res) => {
//   model.create((err, id) => {
//     if (err)
//       return res.status(500).json({ error: "Failed to create QR entry" });

//     const confirmUrl = `http://localhost:3000/confirm/${id}`;
//     QRCode.toDataURL(confirmUrl, (err, qr) => {
//       if (err) return res.status(500).json({ error: "QR generation error" });
//       res.json({ id, qr, link: confirmUrl });
//     });
//   });
// };

// exports.verify = (req, res) => {
//   const id = req.params.id;

//   model.findById(id, (err, qrEntry) => {
//     if (err || !qrEntry) {
//       return res.status(404).send(`
//         <html>
//           <head><title>Invalid QR Code</title></head>
//           <body style="font-family:sans-serif; text-align:center; margin-top:50px;">
//             <h1>Invalid QR Code</h1>
//             <p>This QR code is not recognized.</p>
//           </body>
//         </html>
//       `);
//     }

//     if (!qrEntry.scanned) {
//       res.send(`
//         <html>
//           <head><title>Scanning...</title></head>
//           <body style="font-family:sans-serif; text-align:center; margin-top:50px;">
//             <h1>Scanning QR code...</h1>
//             <script>
//               fetch('/api/qr/scan/${id}', { method: 'POST' })
//                 .then(response => response.json())
//                 .then(data => {
//                   document.body.innerHTML = '<h1>QR Code Scanned Successfully!</h1><p>Thank you for scanning. Your QR code is valid.</p>';
//                 })
//                 .catch(err => {
//                   document.body.innerHTML = '<h1>Error scanning QR code.</h1><p>Please try again later.</p>';
//                 });
//             </script>
//           </body>
//         </html>
//       `);
//     } else {
//       res.send(`
//         <html>
//           <head><title>QR Code Verified</title></head>
//           <body style="font-family:sans-serif; text-align:center; margin-top:50px;">
//             <h1>QR Code Scanned Successfully!</h1>
//             <p>Thank you for scanning. Your QR code is valid.</p>
//             <H3>ThankYou UserName For Booking Tour From Our Website</H3>
//             <H3>I Hope You Enjoy Your Trip Have A Great Journey!</H3>
//             <h1> Your Room No. is ${Math.random(5,10)}</h1>
//             <a href = '../../public/home.html'></a>
//           </body>
//         </html>
//       `);
//     }
//   });
// };

// exports.markScanned = (req, res) => {
//   const id = req.params.id;

//   model.markScanned(id, (err) => {
//     if (err)
//       return res.status(500).json({ error: "Failed to mark as scanned" });
//     res.json({ message: "QR code marked as scanned" });
//   });
// };


// new 3 code

const QRCode = require("qrcode");
const model = require("../models/qrModels");

exports.generate = (req, res) => {
  model.create((err, id) => {
    if (err)
      return res.status(500).json({ error: "Failed to create QR entry" });

    const confirmUrl = `http://localhost:3000/confirm/${id}`;
    QRCode.toDataURL(confirmUrl, (err, qr) => {
      if (err) return res.status(500).json({ error: "QR generation error" });
      res.json({ id, qr, link: confirmUrl });
    });
  });
};

exports.verify = (req, res) => {
  const id = req.params.id;

  model.findById(id, (err, qrEntry) => {
    if (err || !qrEntry) {
      return res.status(404).send(`
        <html>
          <head>
            <title>Invalid QR Code</title>
            ${commonStyle()}
          </head>
          <body>
            <div class="card">
              <h1>❌ Invalid QR Code</h1>
              <p>This QR code is not recognized.</p>
              <a class="button" href="/home.html">Back to Home</a>
            </div>
          </body>
        </html>
      `);
    }

    if (!qrEntry.scanned) {
      model.markScanned(id, (err) => {
        if (err) return res.status(500).send("Error marking scanned.");
        sendThankYouPage(res);
      });
    } else {
      sendThankYouPage(res);
    }
  });

  function sendThankYouPage(res) {
    const roomNumber = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
    res.send(`
      <html>
        <head>
          <title>QR Code Verified</title>
          ${commonStyle()}
        </head>
        <body>
          <div class="card">
            <h1>🎉 Booking Confirmed!</h1>
            <p>Thank you for scanning. Your QR code is valid.</p>
            <h3>Thank you <span id="username">Guest</span> for booking a tour from our website.</h3>
            <h3>We hope you enjoy your trip. Have a great journey!</h3>
            <h2>🚪 Your Room No. is <strong>${roomNumber}</strong></h2>
            <a class="button" href="/home.html">Back to Home</a>
          </div>
          <script>
            const username = localStorage.getItem('username') || 'Guest';
            document.getElementById('username').textContent = username;
          </script>
        </body>
      </html>
    `);
  }

  function commonStyle() {
    return `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
        body {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #00c6ff, #0072ff);
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          animation: fadeIn 1s ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          color: white;
          max-width: 400px;
          width: 90%;
          transform: scale(0.95);
          animation: pop 0.8s ease forwards;
        }
        @keyframes pop {
          to { transform: scale(1); }
        }
        h1, h2, h3, p {
          margin: 20px 0;
        }
        h1 {
          font-size: 2em;
        }
        .button {
          display: inline-block;
          margin-top: 25px;
          padding: 14px 40px;
          font-size: 16px;
          border: none;
          color: #0072ff;
          background: white;
          border-radius: 30px;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.4s ease;
        }
        .button:hover {
          background: #0072ff;
          color: white;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          transform: translateY(-3px);
        }
      </style>
    `;
  }
};

exports.markScanned = (req, res) => {
  const id = req.params.id;

  model.markScanned(id, (err) => {
    if (err)
      return res.status(500).json({ error: "Failed to mark as scanned" });
    res.json({ message: "QR code marked as scanned" });
  });
};
