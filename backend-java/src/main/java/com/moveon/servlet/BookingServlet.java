package com.moveon.servlet;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Map;

import com.moveon.dao.BookingDAO;
import com.moveon.model.BookingRequest;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/bookings")
public class BookingServlet extends BaseServlet {
    private final BookingDAO dao = new BookingDAO();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            BookingRequest b = body(req, BookingRequest.class);
            if (b.userId == null || b.carId == null || b.bookingAmount == null) {
                throw new IllegalArgumentException("userId, carId and bookingAmount are required");
            }
            int id = dao.create(b.userId, b.carId, b.bookingAmount);
            ok(res, Map.of("success", true, "bookingId", id));
        } catch (SQLException | IllegalArgumentException e) {
            error(res, 400, e.getMessage());
        }
    }
}
