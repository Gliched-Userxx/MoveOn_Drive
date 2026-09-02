package com.moveon.servlet;

import java.io.IOException;
import java.util.Map;

import com.moveon.dao.CarDAO;
import com.moveon.model.Car;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/cars/*")
public class CarServlet extends BaseServlet {
    private final CarDAO dao = new CarDAO();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            String p = req.getPathInfo();
            if (p == null || p.equals("/")) {
                ok(res, Map.of("success", true, "cars", dao.findAll()));
                return;
            }
            Car c = dao.findById(Integer.parseInt(p.substring(1)));
            if (c == null) {
                error(res, 404, "Car not found");
                return;
            }
            ok(res, Map.of("success", true, "car", c));
        } catch (Exception e) {
            error(res, 400, e.getMessage());
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            Car c = body(req, Car.class);
            ok(res, Map.of("success", true, "carId", dao.create(c)));
        } catch (Exception e) {
            error(res, 400, e.getMessage());
        }
    }

    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            int id = Integer.parseInt(req.getPathInfo().substring(1));
            Car c = body(req, Car.class);
            ok(res, Map.of("success", dao.update(id, c)));
        } catch (Exception e) {
            error(res, 400, e.getMessage());
        }
    }

    @Override
    protected void doDelete(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            int id = Integer.parseInt(req.getPathInfo().substring(1));
            ok(res, Map.of("success", dao.delete(id)));
        } catch (Exception e) {
            error(res, 400, e.getMessage());
        }
    }
}
