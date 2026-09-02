# Move-On — Pure Java Backend

This backend uses **Java + JDBC + Servlets + Tomcat + MySQL**. It does **not** use Spring, Spring Boot, Hibernate or JPA.

## Requirements
- JDK 17+
- Maven
- MySQL 8+/9+
- Apache Tomcat 10.1+

## 1. Database
Run `src/main/resources/schema.sql` in MySQL Workbench.

Default connection values are:
- URL: `jdbc:mysql://localhost:3306/moveon_db?useSSL=false&serverTimezone=UTC`
- User: `root`
- Password: `root`

If your MySQL password is different, set `MOVEON_DB_PASSWORD` before starting Tomcat.

## 2. Build
```bash
mvn clean package
```
This creates `target/moveon-backend.war`.

## 3. Deploy
Copy the WAR to Tomcat's `webapps` folder and start Tomcat.
Backend URL:
`http://localhost:8080/moveon-backend`

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/cars`
- `GET /api/cars/{id}`
- `POST /api/cars` — CRUD create
- `PUT /api/cars/{id}` — CRUD update
- `DELETE /api/cars/{id}` — CRUD delete
- `POST /api/bookings`
- `POST /api/payments`

The React app in the parent project calls this Java backend.
