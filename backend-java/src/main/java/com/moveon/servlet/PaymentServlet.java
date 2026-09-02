package com.moveon.servlet;

import java.io.IOException;
import java.util.Map;

import com.moveon.dao.BookingDAO;
import com.moveon.dao.PaymentDAO;
import com.moveon.model.PaymentRequest;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/payments")
// Saves a payment after its booking has been created.
public class PaymentServlet extends BaseServlet {
    private final PaymentDAO payments = new PaymentDAO();
    private final BookingDAO bookings = new BookingDAO();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            PaymentRequest p = body(req, PaymentRequest.class);
            if (p.bookingId == null || p.amount == null) {
                throw new IllegalArgumentException("bookingId and amount are required");
            }
            if (!bookings.exists(p.bookingId)) {
                throw new IllegalArgumentException("Booking not found");
            }
            if (p.paymentMethod == null || p.paymentMethod.isBlank()) {
                throw new IllegalArgumentException("Payment method is required");
            }
            int id = payments.create(p.bookingId, p.paymentMethod, p.amount);
            ok(res, Map.of("success", true, "paymentId", id, "message", "Payment recorded successfully"));
        } catch (Exception e) {
            error(res, 400, e.getMessage());
        }
    }
}
