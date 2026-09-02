package com.moveon.config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public final class Database {
    // This class only gives the rest of the application a MySQL connection.
    private Database() {
    }

    private static final String URL = System.getenv()
            .getOrDefault("MOVEON_DB_URL", "jdbc:mysql://localhost:3306/moveon_db");
    private static final String USER = System.getenv()
            .getOrDefault("MOVEON_DB_USER", "root");
    private static final String PASSWORD = System.getenv()
            .getOrDefault("MOVEON_DB_PASSWORD", "root");

    static {
        try {
            // Load the driver once when this class is first used.
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new ExceptionInInitializerError(e);
        }
    }

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }
}
