package com.moveon.dao;

import java.sql.Connection;
import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Types;

import com.moveon.config.Database;
import com.moveon.model.User;
import com.moveon.util.PasswordUtil;

// Contains the SQL used to save and find users.
public class UserDAO {
    public int create(User user) throws SQLException {
        String sql = "INSERT INTO users(full_name,email,phone,date_of_birth,address,driving_license,government_id,password_hash) VALUES(?,?,?,?,?,?,?,?)";
        try (Connection connection = Database.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            statement.setString(1, user.fullName);
            statement.setString(2, user.email);
            statement.setString(3, user.phone);
            if (user.dateOfBirth == null || user.dateOfBirth.isBlank()) {
                statement.setNull(4, Types.DATE);
            } else {
                statement.setDate(4, Date.valueOf(user.dateOfBirth));
            }
            statement.setString(5, user.address);
            statement.setString(6, user.drivingLicense);
            statement.setString(7, user.governmentId);
            statement.setString(8, PasswordUtil.sha256(user.password));
            statement.executeUpdate();
            try (ResultSet generatedKeys = statement.getGeneratedKeys()) {
                generatedKeys.next();
                return generatedKeys.getInt(1);
            }
        }
    }

    public User login(String identifier, String password) throws SQLException {
        String sql = "SELECT id,full_name,email,phone FROM users WHERE (email=? OR phone=?) AND password_hash=?";
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement(sql)) {
            p.setString(1, identifier);
            p.setString(2, identifier);
            p.setString(3, PasswordUtil.sha256(password));
            try (ResultSet r = p.executeQuery()) {
                if (!r.next()) {
                    return null;
                }
                User u = new User();
                u.id = r.getInt("id");
                u.fullName = r.getString("full_name");
                u.email = r.getString("email");
                u.phone = r.getString("phone");
                return u;
            }
        }
    }
}
