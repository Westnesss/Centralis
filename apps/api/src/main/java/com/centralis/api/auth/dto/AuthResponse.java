package com.centralis.api.auth.dto;

public record AuthResponse(String email, String fullName, String message, String token) {}
