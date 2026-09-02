package com.moveon.servlet;

import java.io.IOException;
import java.util.Map;

import com.moveon.dao.UserDAO;
import com.moveon.model.LoginRequest;
import com.moveon.model.User;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/auth/*")
// Handles registration and login requests from the frontend.
public class AuthServlet extends BaseServlet {
    private final UserDAO dao = new UserDAO();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        try {
            String path = req.getPathInfo();
            if ("/register".equals(path)) {
                User u = body(req, User.class);
                if (u.password == null || u.password.isBlank()) {
                    throw new IllegalArgumentException("Password is required");
                }
                int id = dao.create(u);
                ok(res, Map.of("success", true, "userId", id, "message", "Registration successful"));
            } else if ("/login".equals(path)) {
                LoginRequest login = body(req, LoginRequest.class);
                User u = dao.login(login.identifier, login.password);
                if (u == null) {
                    error(res, 401, "Invalid email/phone or password");
                    return;
                }
                ok(res, Map.of("success", true, "user", u));
            } else {
                error(res, 404, "Unknown auth endpoint");
            }
        } catch (Exception e) {
            error(res, 400, e.getMessage() == null ? "Request failed" : e.getMessage());
        }
    }
}
