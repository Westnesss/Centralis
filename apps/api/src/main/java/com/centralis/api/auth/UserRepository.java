package com.centralis.api.auth;

import java.util.Optional;

public interface UserRepository {

  Optional<UserAccount> findByEmail(String email);

  /** Returns empty when the email is already registered. */
  Optional<UserAccount> register(String email, String fullName, String passwordHash);
}
