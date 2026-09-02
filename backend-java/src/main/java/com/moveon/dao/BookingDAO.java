package com.moveon.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

import com.moveon.config.Database;

public class BookingDAO {
    public int create(int userId, int carId, double amount) throws SQLException {
        String q = "INSERT INTO bookings(user_id,car_id,booking_amount) VALUES(?,?,?)";
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement(q, Statement.RETURN_GENERATED_KEYS)) {
            p.setInt(1, userId);
            p.setInt(2, carId);
            p.setDouble(3, amount);
            p.executeUpdate();
            try (ResultSet r = p.getGeneratedKeys()) {
                r.next();
                return r.getInt(1);
            }
        }
    }

    public boolean exists(int id) throws SQLException {
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement("SELECT id FROM bookings WHERE id=?")) {
            p.setInt(1, id);
            try (ResultSet r = p.executeQuery()) {
                return r.next();
            }
        }
    }
}
