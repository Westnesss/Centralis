package com.centralis.api.auth;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

/** Default store (no database). Used by local runs and tests. */
@Repository
@Profile("!postgres")
public class InMemoryUserRepository implements UserRepository {

  private final Map<String, UserAccount> users = new ConcurrentHashMap<>();

  @Override
  public Optional<UserAccount> findByEmail(String email) {
    return Optional.ofNullable(users.get(email));
  }

  @Override
  public Optional<UserAccount> register(String email, String fullName, String passwordHash) {
    UserAccount account = new UserAccount(UUID.randomUUID(), email, fullName, passwordHash);
    return users.putIfAbsent(email, account) == null ? Optional.of(account) : Optional.empty();
  }
}
