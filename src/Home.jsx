import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fortunerImage from "../fortuner.jpeg";
import cretaImage from "../creta.jpg";
import swiftImage from "../swift.jpeg";
import cityImage from "../honda city.jpeg";
import xuv700Image from "../Mahindra xuv700.jpeg";
import bmwX5Image from "../x5.webp";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// Hardcoded car data - no API needed!
const CARS_DATA = [
  {
    id: 1,
    make: "Toyota",
    model: "Fortuner",
    year: 2024,
    class: "SUV - Premium",
    price: 5000,
    engine_cylinders: "2.8L Diesel",
    fuel_type: "Diesel",
    driven_wheels: "4WD",
    image_url: fortunerImage,
  },
  {
    id: 2,
    make: "Hyundai",
    model: "Creta",
    year: 2024,
    class: "SUV - Compact",
    price: 2000,
    engine_cylinders: "1.5L Petrol",
    fuel_type: "Petrol",
    driven_wheels: "FWD",
    image_url: cretaImage,
  },
  {
    id: 3,
    make: "Maruti",
    model: "Swift",
    year: 2024,
    class: "Hatchback",
    price: 1000,
    engine_cylinders: "1.2L Petrol",
    fuel_type: "Petrol",
    driven_wheels: "FWD",
    image_url: swiftImage,
  },
  {
    id: 4,
    make: "Honda",
    model: "City",
    year: 2024,
    class: "Sedan",
    price: 1500,
    engine_cylinders: "1.5L Petrol",
    fuel_type: "Petrol",
    driven_wheels: "FWD",
    image_url: cityImage,
  },
  {
    id: 5,
    make: "Mahindra",
    model: "XUV700",
    year: 2024,
    class: "SUV - Premium",
    price: 3500,
    engine_cylinders: "2.0L Diesel",
    fuel_type: "Diesel",
    driven_wheels: "AWD",
    image_url: xuv700Image,
  },
  {
    id: 6,
    make: "BMW",
    model: "X5",
    year: 2024,
    class: "Luxury SUV",
    price: 12000,
    engine_cylinders: "3.0L Diesel",
    fuel_type: "Diesel",
    driven_wheels: "AWD",
    image_url: bmwX5Image,
  },
];

function Home() {
  const [cars, setCars] = useState(null);
  const [error, setError] = useState("");
  const noCarsAvailable = Array.isArray(cars) && cars.length === 0 && !error;

  useEffect(() => {
    // Simulate a small delay for better UX
    const timer = setTimeout(() => {
      setCars(CARS_DATA);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Cars checked before you book</p>
            <h1>Pick a car, book it, and get moving.</h1>
            <p className="hero-text">
              MoveOn Drive keeps the booking simple: clear car details, a
              quick login, and a payment step that does not get in your way.
            </p>
            <div className="hero-points" aria-label="Booking highlights">
              <span>Clean details</span>
              <span>Fast checkout</span>
              <span>Support ready</span>
            </div>
            <div className="hero-actions">
              <a href="#available-cars" className="btn btn-dark">
                View Cars
              </a>
              <Link to="/register" className="btn btn-outline-dark">
                Create Account
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <img src={fortunerImage} alt="Toyota Fortuner available for booking" />
          </div>
        </div>
      </section>

      <section className="container content-section" id="available-cars">
        <div className="section-heading">
          <p className="eyebrow">Ready when you are</p>
          <h2>Cars you can book today</h2>
        </div>

      {(error || noCarsAvailable) && (
        <div className="alert alert-warning soft-alert" role="alert">
          {error || "No cars available right now."}
        </div>
      )}

      {cars?.length ? (
        <div className="car-list">
          {cars.map((car) => (
            <div className="car-card" key={`${car.year}-${car.make}-${car.model}`}>
              <img
                className="car-image"
                src={car.image_url}
                alt={`${car.make} ${car.model}`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = fortunerImage;
                }}
              />

              <div className="car-card-body">
                <div>
                  <span className="car-badge">{car.year || "New"}</span>
                  <h3>
                    {car.make} {car.model}
                  </h3>
                  <p className="muted-text">
                    {car.class || "Inspected and ready for your next trip"}
                  </p>
                </div>

                <div className="car-specs">
                  <div>
                    <span>Car price</span>
                    <strong>{car.price ? formatCurrency(car.price) : "Price unavailable"}</strong>
                  </div>
                  <div>
                    <span>Engine</span>
                    <strong>{car.engine_cylinders || "Details soon"}</strong>
                  </div>
                  <div>
                    <span>Fuel Type</span>
                    <strong>{car.fuel_type || "Details soon"}</strong>
                  </div>
                  <div>
                    <span>Drive Type</span>
                    <strong>{car.driven_wheels || "Details soon"}</strong>
                  </div>
                </div>

                <Link
                  to={`/payment?carId=${car.id}&car=${encodeURIComponent(`${car.make} ${car.model}`)}&price=${car.price}`}
                  className="btn btn-primary app-btn"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : noCarsAvailable || error ? null : (
        <div className="car-card loading-card">
          <h3>Finding available cars</h3>
          <p className="muted-text">Give us a moment while we bring in the latest details.</p>
        </div>
      )}
      </section>
    </main>
  );
}

export default Home;
