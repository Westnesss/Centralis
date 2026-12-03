package com.centralis.api.auth;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Optional;
import java.util.UUID;
import javax.sql.DataSource;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

/** PostgreSQL store. Uses the SECURITY DEFINER functions created in CENT-47. */
@Repository
@Profile("postgres")
public class JdbcUserRepository implements UserRepository {

  private static final String UNIQUE_VIOLATION = "23505";

  private final DataSource dataSource;

  public JdbcUserRepository(DataSource dataSource) {
    this.dataSource = dataSource;
  }

  @Override
  public Optional<UserAccount> findByEmail(String email) {
    String sql = "SELECT id, email, full_name, password_hash FROM find_user_for_login(?)";
    try (Connection connection = dataSource.getConnection();
        PreparedStatement statement = connection.prepareStatement(sql)) {
      statement.setString(1, email);
      try (ResultSet rs = statement.executeQuery()) {
        if (!rs.next()) {
          return Optional.empty();
        }
        return Optional.of(
            new UserAccount(
                rs.getObject("id", UUID.class),
                rs.getString("email"),
                rs.getString("full_name"),
                rs.getString("password_hash")));
      }
    } catch (SQLException e) {
      throw new IllegalStateException("Database error while looking up the user", e);
    }
  }

  @Override
  public Optional<UserAccount> register(String email, String fullName, String passwordHash) {
    try (Connection connection = dataSource.getConnection();
        PreparedStatement statement =
            connection.prepareStatement("SELECT register_user(?, ?, ?)")) {
      statement.setString(1, email);
      statement.setString(2, fullName);
      statement.setString(3, passwordHash);
      try (ResultSet rs = statement.executeQuery()) {
        rs.next();
        return Optional.of(new UserAccount(rs.getObject(1, UUID.class), email, fullName, passwordHash));
      }
    } catch (SQLException e) {
      if (UNIQUE_VIOLATION.equals(e.getSQLState())) {
        return Optional.empty();
      }
      throw new IllegalStateException("Database error while registering the user", e);
    }
  }
}
