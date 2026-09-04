import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { readApiResponse } from "./api";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function Payment({ user }) {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [searchParams] = useSearchParams();
  const carId = Number(searchParams.get("carId")) || 0;
  const carName = searchParams.get("car") || "Selected car";
  const carPrice = Number(searchParams.get("price")) || 0;
  const [message, setMessage] = useState("");
  const bookingAmount = carPrice * 0.25;

  const paymentMethods = [
    {
      id: "upi",
      title: "UPI",
      detail: "Google Pay, PhonePe, Paytm, or any UPI app.",
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      detail: "Visa, Mastercard, RuPay, and other bank cards.",
    },
    {
      id: "net-banking",
      title: "Net Banking",
      detail: "Pay directly through your bank account.",
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!paymentMethod) {
      setPaymentError("Please select a payment method first.");
      return;
    }

    setPaymentError("");
    try {
      const bookingRes = await fetch("/api/bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, carId, bookingAmount })
      });
      const booking = await readApiResponse(bookingRes);
      const paymentRes = await fetch("/api/payments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking.bookingId, paymentMethod, amount: bookingAmount })
      });
      await readApiResponse(paymentRes);
      setMessage(`Payment recorded successfully. Booking #${booking.bookingId}`);
    } catch (err) {
      const errorMessage = err.message?.includes("HTTP 500")
        ? "Payment processing is currently under construction. Your booking was not charged. Please try again later."
        : err.message || "We could not complete your payment. Please try again.";
      setPaymentError(errorMessage);
    }
  };

  return (
    <main className="checkout-page">
      <form className="full-screen-form payment-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Checkout</p>
        <h2>Payment</h2>
        <p className="form-subtitle">Pay 25% now to confirm your booking for {carName}.</p>

        <div className="booking-summary payment-summary">
          <span>Car price</span>
          <strong>{carPrice ? formatCurrency(carPrice) : "Price unavailable"}</strong>
        </div>
        <div className="booking-summary payment-summary">
          <span>Booking amount (25%)</span>
          <strong>{carPrice ? formatCurrency(bookingAmount) : "Price unavailable"}</strong>
        </div>

        <fieldset className="payment-method-group">
          <legend className="form-label">Payment Method</legend>
          {paymentMethods.map((method) => (
            <label
              className={`payment-method-card ${
                paymentMethod === method.id ? "selected" : ""
              }`}
              key={method.id}
            >
              <input
                type="radio"
                name="payment-method"
                value={method.id}
                checked={paymentMethod === method.id}
                onChange={() => {
                  setPaymentMethod(method.id);
                  setPaymentError("");
                }}
              />
              <span className="payment-radio-dot" aria-hidden="true" />
              <span>
                <strong>{method.title}</strong>
                <small>{method.detail}</small>
              </span>
            </label>
          ))}
        </fieldset>

        {paymentError && <div className="payment-alert" role="alert">{paymentError}</div>}
        {message && <div className="alert alert-success" role="alert">{message}</div>}

        <button className="btn btn-primary app-btn w-100">
          Pay Now
        </button>
      </form>
    </main>
  );
}

export default Payment;
