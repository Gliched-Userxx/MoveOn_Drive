package com.moveon.util;

import java.io.IOException;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.http.HttpServletResponse;

// Small JSON helper used by the servlets.
public final class Json {
    private static final ObjectMapper mapper = new ObjectMapper();

    private Json() {
    }

    // Send a Java object back to the frontend as JSON.
    public static void send(HttpServletResponse response, int status, Object data) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write(mapper.writeValueAsString(data));
    }

    // Read JSON sent by the frontend and turn it into a Java object.
    public static <T> T readValue(java.io.BufferedReader reader, Class<T> type) throws IOException {
        return mapper.readValue(reader, type);
    }
}
