package com.moveon.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

import com.moveon.config.Database;

public class PaymentDAO {
    public int create(int bookingId, String method, double amount) throws SQLException {
        String q = "INSERT INTO payments(booking_id,payment_method,amount,status) VALUES(?,?,?,'SUCCESS')";
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement(q, Statement.RETURN_GENERATED_KEYS)) {
            p.setInt(1, bookingId);
            p.setString(2, method);
            p.setDouble(3, amount);
            p.executeUpdate();
            try (ResultSet r = p.getGeneratedKeys()) {
                r.next();
                return r.getInt(1);
            }
        }
    }
}
