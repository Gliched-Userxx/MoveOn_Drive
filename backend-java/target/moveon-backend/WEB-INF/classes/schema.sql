CREATE DATABASE IF NOT EXISTS moveon_db;
USE moveon_db;

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20),
  date_of_birth DATE,
  address VARCHAR(500),
  driving_license VARCHAR(100),
  government_id VARCHAR(100),
  password_hash VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cars (
  id INT PRIMARY KEY AUTO_INCREMENT,
  year INT NOT NULL,
  make VARCHAR(60) NOT NULL,
  model VARCHAR(80) NOT NULL,
  cylinders INT DEFAULT 0,
  fuel_type VARCHAR(40),
  drive_type VARCHAR(40),
  transmission VARCHAR(40),
  car_class VARCHAR(80),
  city_mpg INT,
  highway_mpg INT,
  price DECIMAL(12,2) NOT NULL,
  image_url VARCHAR(1000),
  available BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  car_id INT NOT NULL,
  booking_amount DECIMAL(12,2) NOT NULL,
  status VARCHAR(30) DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_booking_car FOREIGN KEY (car_id) REFERENCES cars(id)
);

CREATE TABLE IF NOT EXISTS payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  booking_id INT NOT NULL,
  payment_method VARCHAR(30) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  status VARCHAR(30) DEFAULT 'SUCCESS',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 2011,'BMW','650i',8,'Gasoline','RWD','Automatic','Convertible',17,25,20000,'https://commons.wikimedia.org/wiki/Special:FilePath/BMW_650i_convertible_--_2011_DC.jpg?width=900'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='BMW' AND model='650i');
INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 2021,'Toyota','Camry',4,'Hybrid','FWD','Automatic','Midsize sedan',51,58,3000,'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Camry_front_20071025.jpg?width=900'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='Toyota' AND model='Camry');
INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 1993,'Honda','Accord',4,'Gasoline','FWD','Automatic','Sedan',21,30,7000,'https://bringatrailer.com/wp-content/uploads/2023/06/1993-Honda-Accord-1HGCB9857PA008694-001-27811-scaled.jpg'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='Honda' AND model='Accord');
INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 2022,'Audi','A4',4,'Gasoline','AWD','Automatic','Executive sedan',24,31,6000,'https://commons.wikimedia.org/wiki/Special:FilePath/Audi_A4_front.JPG?width=900'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='Audi' AND model='A4');
INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 1994,'Ford','Mustang GT',8,'Gasoline','RWD','Manual','Coupe',14,20,10000,'https://cdn.dealeraccelerate.com/cam/34/1846/76317/1920x1440/1994-ford-mustang-gt'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='Ford' AND model='Mustang GT');
INSERT INTO cars (year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url)
SELECT 2024,'Tesla','Model 3',0,'Electric','AWD','Automatic','Electric sedan',123,115,4450000,'https://commons.wikimedia.org/wiki/Special:FilePath/Tesla_Model_3_Front_View.jpg?width=900'
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE make='Tesla' AND model='Model 3');
