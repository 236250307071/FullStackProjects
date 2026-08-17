const express = require("express");
const path = require("path");
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
const placeRoutes = require('./backend/routes/placeRoutes');
const categoryRoutes = require('./backend/routes/categoryRoutes');
const roomRoutes = require('./backend/routes/roomRoutes');
const amenityRoutes = require('./backend/routes/amenitiesRoutes');
const hotelRoutes = require('./backend/routes/hotelRoutes');
const hotelRoomRoutes = require('./backend/routes/hotelRoomRoutes');
const qrRoutes = require('./backend/routes/qrRoutes');
const hotelAmenityRoutes = require('./backend/routes/hotelAmenityRoutes');
const visitorRoutes = require('./backend/routes/visitorRoutes');

app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); 

app.get('/confirm/:id', qrRoutes); 

app.use('/api/categories', categoryRoutes);
app.use('/api/places', placeRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/amenities', amenityRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/qr', qrRoutes);
app.use('/api', hotelRoomRoutes);
app.use('/api', hotelAmenityRoutes);
app.use('/api', visitorRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});










