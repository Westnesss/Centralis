package com.centralis.api.auth;

import com.centralis.api.auth.dto.AuthResponse;
import com.centralis.api.auth.dto.LoginRequest;
import com.centralis.api.auth.dto.RegisterRequest;
import com.centralis.api.error.ApiException;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

  private final InMemoryUserRepository repository;
  private final EmailDomainPolicy domainPolicy;
  private final PasswordEncoder encoder = new BCryptPasswordEncoder();

  public AuthService(InMemoryUserRepository repository, EmailDomainPolicy domainPolicy) {
    this.repository = repository;
    this.domainPolicy = domainPolicy;
  }

  public AuthResponse register(RegisterRequest request) {
    String email = requireInstitutional(request.email());
    String hash = encoder.encode(request.password());
    UserAccount account = new UserAccount(email, request.fullName().trim(), hash);
    if (!repository.saveIfAbsent(account)) {
      throw new ApiException(HttpStatus.CONFLICT, "Email is already registered");
    }
    return new AuthResponse(email, account.fullName(), "Registration successful");
  }

  public AuthResponse login(LoginRequest request) {
    String email = requireInstitutional(request.email());
    UserAccount account =
        repository
            .findByEmail(email)
            .filter(user -> encoder.matches(request.password(), user.passwordHash()))
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));
    return new AuthResponse(email, account.fullName(), "Login successful");
  }

  private String requireInstitutional(String rawEmail) {
    if (!domainPolicy.isInstitutional(rawEmail)) {
      String message = "Only @" + domainPolicy.getAllowedDomain() + " emails are allowed";
      throw new ApiException(HttpStatus.FORBIDDEN, message);
    }
    return rawEmail.trim().toLowerCase(Locale.ROOT);
  }
}
