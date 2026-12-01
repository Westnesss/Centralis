package com.centralis.api.auth;

import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Repository;

/** Temporary store. It will be replaced by PostgreSQL in CENT-47. */
@Repository
public class InMemoryUserRepository {

  private final Map<String, UserAccount> users = new ConcurrentHashMap<>();

  public Optional<UserAccount> findByEmail(String email) {
    return Optional.ofNullable(users.get(email));
  }

  /** Returns false when the email was already registered. */
  public boolean saveIfAbsent(UserAccount account) {
    return users.putIfAbsent(account.email(), account) == null;
  }
}
