package com.moveon.servlet;

import java.io.IOException;
import java.util.Map;

import com.moveon.util.Json;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

// Shared helper methods used by every API servlet.
public abstract class BaseServlet extends HttpServlet {
    protected void cors(HttpServletResponse r) {
        // Let the React application call these endpoints during development.
        r.setHeader("Access-Control-Allow-Origin", "*");
        r.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
        r.setHeader("Access-Control-Allow-Headers", "Content-Type");
    }

    protected void ok(HttpServletResponse r, Object o) throws IOException {
        cors(r);
        Json.send(r, 200, o);
    }

    protected void error(HttpServletResponse r, int s, String m) throws IOException {
        cors(r);
        Json.send(r, s, Map.of("success", false, "message", m));
    }

    protected <T> T body(HttpServletRequest req, Class<T> type) throws IOException {
        return Json.readValue(req.getReader(), type);
    }

    @Override
    protected void doOptions(HttpServletRequest req, HttpServletResponse r) throws IOException {
        cors(r);
        r.setStatus(204);
    }
}
