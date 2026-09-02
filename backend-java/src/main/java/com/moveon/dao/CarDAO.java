package com.moveon.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import com.moveon.config.Database;
import com.moveon.model.Car;

// Contains all database queries for cars.
public class CarDAO {
    private Car map(ResultSet r) throws SQLException {
        Car c = new Car();
        c.id = r.getInt("id");
        c.year = r.getInt("year");
        c.make = r.getString("make");
        c.model = r.getString("model");
        c.cylinders = r.getInt("cylinders");
        c.fuelType = r.getString("fuel_type");
        c.driveType = r.getString("drive_type");
        c.transmission = r.getString("transmission");
        c.carClass = r.getString("car_class");
        c.cityMpg = (Integer) r.getObject("city_mpg");
        c.highwayMpg = (Integer) r.getObject("highway_mpg");
        c.price = r.getDouble("price");
        c.imageUrl = r.getString("image_url");
        c.available = r.getBoolean("available");
        return c;
    }

    public List<Car> findAll() throws SQLException {
        List<Car> out = new ArrayList<>();
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement("SELECT * FROM cars ORDER BY id");
             ResultSet r = p.executeQuery()) {
            while (r.next()) {
                out.add(map(r));
            }
        }
        return out;
    }

    public Car findById(int id) throws SQLException {
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement("SELECT * FROM cars WHERE id=?")) {
            p.setInt(1, id);
            try (ResultSet r = p.executeQuery()) {
                return r.next() ? map(r) : null;
            }
        }
    }

    public int create(Car x) throws SQLException {
        String q = "INSERT INTO cars(year,make,model,cylinders,fuel_type,drive_type,transmission,car_class,city_mpg,highway_mpg,price,image_url,available) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)";
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement(q, Statement.RETURN_GENERATED_KEYS)) {
            set(p, x);
            p.executeUpdate();
            try (ResultSet r = p.getGeneratedKeys()) {
                r.next();
                return r.getInt(1);
            }
        }
    }

    public boolean update(int id, Car x) throws SQLException {
        String q = "UPDATE cars SET year=?,make=?,model=?,cylinders=?,fuel_type=?,drive_type=?,transmission=?,car_class=?,city_mpg=?,highway_mpg=?,price=?,image_url=?,available=? WHERE id=?";
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement(q)) {
            set(p, x);
            p.setInt(14, id);
            return p.executeUpdate() > 0;
        }
    }

    public boolean delete(int id) throws SQLException {
        try (Connection c = Database.getConnection();
             PreparedStatement p = c.prepareStatement("DELETE FROM cars WHERE id=?")) {
            p.setInt(1, id);
            return p.executeUpdate() > 0;
        }
    }

    private void set(PreparedStatement p, Car x) throws SQLException {
        p.setInt(1, x.year);
        p.setString(2, x.make);
        p.setString(3, x.model);
        p.setObject(4, x.cylinders);
        p.setString(5, x.fuelType);
        p.setString(6, x.driveType);
        p.setString(7, x.transmission);
        p.setString(8, x.carClass);
        p.setObject(9, x.cityMpg);
        p.setObject(10, x.highwayMpg);
        p.setDouble(11, x.price);
        p.setString(12, x.imageUrl);
        p.setBoolean(13, x.available == null || x.available);
    }
}
