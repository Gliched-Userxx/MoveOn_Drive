package com.moveon.model;

// This class stores one user's data from the frontend or database.
public class User {
    // The database-generated ID for this user.
    public Integer id;
    // The customer's full name.
    public String fullName;
    // The customer's unique email address.
    public String email;
    // The customer's phone number.
    public String phone;
    // Date of birth sent as text in yyyy-MM-dd format.
    public String dateOfBirth;
    // The customer's address.
    public String address;
    // Driving licence number used for identity details.
    public String drivingLicense;
    // Government ID such as Aadhaar or PAN.
    public String governmentId;
    // Plain password received only during registration/login.
    public String password;
}
