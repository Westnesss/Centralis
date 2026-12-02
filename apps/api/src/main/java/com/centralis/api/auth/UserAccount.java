package com.centralis.api.auth;

public record UserAccount(String email, String fullName, String passwordHash) {}
