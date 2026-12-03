package com.centralis.api.auth;

import com.centralis.api.error.ApiException;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

/** Extracts the authenticated user id from an "Authorization: Bearer" header. */
@Component
public class BearerAuth {

  private static final String PREFIX = "Bearer ";

  private final TokenService tokenService;

  public BearerAuth(TokenService tokenService) {
    this.tokenService = tokenService;
  }

  public UUID requireUserId(String authorizationHeader) {
    if (authorizationHeader == null || !authorizationHeader.startsWith(PREFIX)) {
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Missing bearer token");
    }
    String token = authorizationHeader.substring(PREFIX.length()).trim();
    return tokenService
        .verify(token)
        .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid or expired token"));
  }
}
