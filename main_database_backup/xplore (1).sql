-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 06, 2025 at 03:30 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `xplore`
--

-- --------------------------------------------------------

--
-- Table structure for table `amenities`
--

CREATE TABLE `amenities` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `amenities`
--

INSERT INTO `amenities` (`id`, `name`, `description`) VALUES
(6, 'Air Conditioner', 'Enjoy a refreshing and relaxing atmosphere with fully air-conditioned rooms.'),
(7, 'Bathtub', 'Pamper yourself with a soothing bath in rooms that include a private bathtub.'),
(8, 'Shower', 'Freshen up anytime with an easy-to-use, private shower in every room.'),
(9, 'Television', 'Relax and enjoy your favorite shows with an in-room television.'),
(10, 'WiFi', 'Enjoy seamless connectivity with high-speed WiFi in every corner of the hotel'),
(11, 'Telephone', 'In-room telephones provide seamless access to personalized service and guest support.'),
(12, 'Kitchen', 'Enjoy the freedom of a stylish, fully furnished kitchen perfect for extended stays.'),
(13, 'Mini Bar', 'Indulge in premium refreshments from the thoughtfully curated in-room mini-bar.');

-- --------------------------------------------------------

--
-- Table structure for table `category_state`
--

CREATE TABLE `category_state` (
  `id` int(11) NOT NULL,
  `cat_name` varchar(100) NOT NULL,
  `cat_img` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category_state`
--

INSERT INTO `category_state` (`id`, `cat_name`, `cat_img`) VALUES
(1, 'Sasan', '1750856274455.jpg'),
(2, 'Diu-Daman', '1750856384856.webp'),
(3, 'Vadodara', '1750856412853.webp'),
(4, 'Modhera', '1750856435506.jpg'),
(5, 'Kutchh', '1750856467600.webp'),
(6, 'Saputara', '1750859083486.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `hotels`
--

CREATE TABLE `hotels` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `type` varchar(50) DEFAULT NULL,
  `img` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `place_id` int(11) DEFAULT NULL,
  `cat_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `hotels`
--

INSERT INTO `hotels` (`id`, `name`, `type`, `img`, `address`, `place_id`, `cat_id`) VALUES
(10, 'Savaaj Resort - Sasan Gir', 'Resort Hotel', '1751703504891-940344816.webp', 'Sasan-Talala Road, Chitrod Gir, Gir National Park, Gujarat, India – 362135', 1, 1),
(11, 'Asiatic Lion Lodge', 'wildlife lodge and an eco-friendly boutique hotel', '1751703677559-656623991.webp', ' Sasan Gir-Bhalchhel-Haripur Road, At. Haripur (Gir), Dist. Junagadh, Gujarat (India)', 2, 1),
(12, 'Radhika Beach Resort', 'Resort Hotel', '1751703906803-638858793.jpeg', ' Nagoa Beach Rd, Diu, Daman and Nagar Haveli and Dadra and Nagar Haveli 362520', 5, 2),
(13, 'Praveg Beach Resort', 'Luxury Resort', '1751704105472-428690004.jpeg', 'Nagoa Beach Road, located near Moti Daman Fort at Lighthouse Diu, 396210', 5, 2),
(14, 'Sayaji Hotel', '5-star business hotel', '1751704316868-481504167.jpeg', 'Near Bhimnath Bridge, Opp. Parsi Agyari, Sayajiganj, Vadodara 390005', 9, 3),
(15, 'Ajwa Road Villa (Hotel Krishna Villa)', 'Delight Villa', '1751704487792-600601263.jpeg', '3rd Floor, Kanha City, Opp. Kailash Party Plot, Apollo Tyre Circle, Ajwa Road, Vadodara 390019.', 10, 3),
(16, 'Modhera Sunrise Resort', 'Resort Hotel', '1751704637525-283082803.jpeg', 'located Behind The Sun Temple, Modhera, Gujarat, 384212', 13, 4),
(17, 'Sun Glorious Hotel', '5-star hotel.', '1751704845093-172814487.jpeg', ' Near Sun Temple, Modhera, Mahesana, Gujarat, 384212.', 15, 4),
(18, 'Kutch Safari Resort', '3-star hotel', '1751705181680-256935018.jpeg', 'near Rudramata Dam in Bhuj, Kutch, Gujarat', 20, 5),
(19, 'Rann Bhumi Cottage', 'HomeStay', '1751705337519-300428644.jpeg', 'Rann Bhumi Resort, Hodka Village, Banni - Kutch, Bhuj, Gujarat, India, 370510', 23, 5),
(20, 'Shilpi Hill Resort', '3-star hotel', '1751705904501-300195605.jpeg', 'Near Shopping Centre, Saputara, Dangs, Gujarat, 394720', 16, 6),
(21, 'Savshanti Lake Resort', '3 Star-Hotel', '1751706018359-303814209.jpeg', 'Nageshwar Mahadev Road, At & Post-Saputara, Tal. Ahwa, 394720, Saputara, India.', 16, 6);

-- --------------------------------------------------------

--
-- Table structure for table `hotel_room`
--

CREATE TABLE `hotel_room` (
  `hotel_id` int(11) NOT NULL,
  `room_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `places`
--

CREATE TABLE `places` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `cat_id` int(11) DEFAULT NULL,
  `flag` varchar(5) DEFAULT NULL,
  `info` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `places`
--

INSERT INTO `places` (`id`, `name`, `img`, `cat_id`, `flag`, `info`) VALUES
(1, 'Wildlife Sanctuary', '1750859317795.jpg', 1, NULL, NULL),
(2, 'Sakkarbaug Zoological Garden', '1750859344607.png', 1, NULL, NULL),
(3, 'Tulsi Shyam Hot Springs', '1750859365702.jpg', 1, NULL, NULL),
(4, 'Durbar Hall Museum', '1750859385326.jpg', 1, NULL, NULL),
(5, 'Diu Fort', '1750859518549.webp', 2, NULL, NULL),
(6, 'Church of Bom Jesus', '1750859541058.jpg', 2, NULL, NULL),
(7, 'Jetty Garden', '1750859566355.jpg', 2, NULL, NULL),
(8, 'LightHouse', '1750859579989.jpg', 2, NULL, NULL),
(9, 'Laxmii-Vilas Palace', '1750859643687.jpg', 3, NULL, NULL),
(10, 'Ajwa Garden & Nimeta Garden', '1750859687404.jpg', 3, NULL, NULL),
(11, 'Sayaji Baug Zoo', '1750859701042.jpg', 3, NULL, NULL),
(12, 'Sayaji Baug (Kamati Baug)', '1750859716708.jpg', 3, NULL, NULL),
(13, 'HatGadh Fort', '1750859864685.jpg', 6, NULL, NULL),
(14, 'Pandava Gufa', '1750859927480.jpg', 6, NULL, NULL),
(15, 'Gira WaterFalls', '1750859992815.jpg', 6, NULL, NULL),
(16, 'Saputara Tribal Museum', '1750860022020.webp', 6, NULL, NULL),
(17, 'Modhera SunTemple', '1750860171182.jpg', 4, NULL, NULL),
(18, 'Surya Kund', '1750860223503.jpg', 4, NULL, NULL),
(19, 'Modhera Stepwell', '1750860255867.jpg', 4, NULL, NULL),
(20, 'Great White-Rann of Kutch ', '1750860298930.jpg', 5, NULL, NULL),
(21, 'Aina Mahal', '1750860314017.jpg', 5, NULL, NULL),
(22, 'Narayan Sarovar', '1750860330646.jpg', 5, NULL, NULL),
(23, 'Kutch Museum', '1750860349395.png', 5, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `qr_codes`
--

CREATE TABLE `qr_codes` (
  `id` int(11) NOT NULL,
  `qr` varchar(255) NOT NULL,
  `scanned` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `qr_codes`
--

INSERT INTO `qr_codes` (`id`, `qr`, `scanned`) VALUES
(1, '', 1),
(2, '', 1),
(3, '', 0),
(4, '', 0),
(5, '', 1),
(6, '', 0),
(7, '', 1),
(8, '', 0),
(9, '', 0),
(10, '', 0),
(11, '', 0),
(12, '', 0),
(13, '', 0),
(14, '', 0),
(15, '', 0),
(16, '', 1),
(17, '', 0),
(18, '', 0),
(19, '', 0),
(20, '', 1),
(21, '', 1),
(22, '', 1),
(23, '', 1);

-- --------------------------------------------------------

--
-- Table structure for table `room`
--

CREATE TABLE `room` (
  `id` int(11) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `tax` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `room`
--

INSERT INTO `room` (`id`, `img`, `type`, `price`, `tax`) VALUES
(2, '1751706304592.webp', 'Double Room', 5392.00, 500.00),
(3, '1751706554700.webp', 'Deluxe Room', 4519.00, 400.00),
(4, '1751706644596.jpeg', 'Twin Room', 6500.00, 560.00),
(5, '1751706683198.jpeg', 'Standard Room', 7000.00, 650.00),
(6, '1751706734730.jpeg', 'King Room', 3000.00, 250.00),
(7, '1751706757487.jpeg', 'Villa', 8000.00, 750.00),
(8, '1751706807901.jpeg', 'Queen Room', 4500.00, 380.00);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `city`) VALUES
(9, 'Jenil Monani', 'jenilmonani979@gmail.com', '$2b$10$1D/4uwTuT0ANC8ywArYY2OviTCS1ZL82rXrw7ZmNpfeW37gkRfHiS', 'Jamnagar'),
(11, 'abc', 'abc@abc.com', '$2b$10$jdY8ybMnCrWZqkQBk62Ez.3jDJPY8l2ibWsudgE5i1m5h81omTvmi', 'jamnagar');

-- --------------------------------------------------------

--
-- Table structure for table `visitor`
--

CREATE TABLE `visitor` (
  `id` int(11) NOT NULL,
  `first_name` varchar(50) DEFAULT NULL,
  `last_name` varchar(50) DEFAULT NULL,
  `checkin` date DEFAULT NULL,
  `checkout` date DEFAULT NULL,
  `adult` int(11) DEFAULT NULL,
  `kid` int(11) DEFAULT NULL,
  `mobile` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `special_request` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `aadhar_no` varchar(20) DEFAULT NULL,
  `hotel_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `amenities`
--
ALTER TABLE `amenities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `category_state`
--
ALTER TABLE `category_state`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hotels`
--
ALTER TABLE `hotels`
  ADD PRIMARY KEY (`id`),
  ADD KEY `place_id` (`place_id`),
  ADD KEY `cat_id` (`cat_id`);

--
-- Indexes for table `hotel_room`
--
ALTER TABLE `hotel_room`
  ADD PRIMARY KEY (`hotel_id`,`room_id`),
  ADD KEY `room_id` (`room_id`);

--
-- Indexes for table `places`
--
ALTER TABLE `places`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cat_id` (`cat_id`);

--
-- Indexes for table `qr_codes`
--
ALTER TABLE `qr_codes`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `room`
--
ALTER TABLE `room`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `visitor`
--
ALTER TABLE `visitor`
  ADD PRIMARY KEY (`id`),
  ADD KEY `hotel_id` (`hotel_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `amenities`
--
ALTER TABLE `amenities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `category_state`
--
ALTER TABLE `category_state`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `hotels`
--
ALTER TABLE `hotels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `places`
--
ALTER TABLE `places`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `qr_codes`
--
ALTER TABLE `qr_codes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `room`
--
ALTER TABLE `room`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `visitor`
--
ALTER TABLE `visitor`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `hotels`
--
ALTER TABLE `hotels`
  ADD CONSTRAINT `hotels_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`),
  ADD CONSTRAINT `hotels_ibfk_2` FOREIGN KEY (`cat_id`) REFERENCES `category_state` (`id`);

--
-- Constraints for table `hotel_room`
--
ALTER TABLE `hotel_room`
  ADD CONSTRAINT `hotel_room_ibfk_1` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`),
  ADD CONSTRAINT `hotel_room_ibfk_2` FOREIGN KEY (`room_id`) REFERENCES `room` (`id`);

--
-- Constraints for table `places`
--
ALTER TABLE `places`
  ADD CONSTRAINT `places_ibfk_1` FOREIGN KEY (`cat_id`) REFERENCES `category_state` (`id`);

--
-- Constraints for table `visitor`
--
ALTER TABLE `visitor`
  ADD CONSTRAINT `visitor_ibfk_1` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
