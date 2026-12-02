package com.centralis.api.documents;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

/** PostgreSQL store. Quota is reserved with a single atomic UPDATE. */
@Repository
@Profile("postgres")
public class JdbcDocumentRepository implements DocumentRepository {

  private final UserScopedJdbc jdbc;

  public JdbcDocumentRepository(UserScopedJdbc jdbc) {
    this.jdbc = jdbc;
  }

  @Override
  public boolean insertWithinQuota(DocumentRecord doc) {
    return jdbc.execute(
        doc.ownerId(),
        connection -> {
          try (PreparedStatement reserve = connection.prepareStatement(DocumentSql.RESERVE_QUOTA)) {
            reserve.setLong(1, doc.sizeBytes());
            reserve.setObject(2, doc.ownerId());
            reserve.setLong(3, doc.sizeBytes());
            if (reserve.executeUpdate() == 0) {
              return false;
            }
          }
          try (PreparedStatement insert = connection.prepareStatement(DocumentSql.INSERT_DOCUMENT)) {
            insert.setObject(1, doc.id());
            insert.setObject(2, doc.ownerId());
            insert.setString(3, doc.title());
            insert.setString(4, doc.fileName());
            insert.setLong(5, doc.sizeBytes());
            insert.setString(6, doc.status());
            insert.setTimestamp(7, Timestamp.from(doc.createdAt()));
            insert.executeUpdate();
          }
          return true;
        });
  }

  @Override
  public List<DocumentRecord> findByOwner(UUID ownerId) {
    return jdbc.execute(
        ownerId,
        connection -> {
          try (PreparedStatement select = connection.prepareStatement(DocumentSql.SELECT_DOCUMENTS)) {
            select.setObject(1, ownerId);
            try (ResultSet rs = select.executeQuery()) {
              List<DocumentRecord> documents = new ArrayList<>();
              while (rs.next()) {
                documents.add(map(rs));
              }
              return documents;
            }
          }
        });
  }

  @Override
  public QuotaStatus getQuota(UUID ownerId) {
    return jdbc.execute(
        ownerId,
        connection -> {
          try (PreparedStatement select = connection.prepareStatement(DocumentSql.SELECT_QUOTA)) {
            select.setObject(1, ownerId);
            try (ResultSet rs = select.executeQuery()) {
              if (!rs.next()) {
                return new QuotaStatus(0, 0, 0, 0);
              }
              return new QuotaStatus(rs.getLong(1), rs.getLong(2), rs.getLong(3), rs.getLong(4));
            }
          }
        });
  }

  private static DocumentRecord map(ResultSet rs) throws SQLException {
    return new DocumentRecord(
        rs.getObject("id", UUID.class),
        rs.getObject("owner_id", UUID.class),
        rs.getString("title"),
        rs.getString("file_name"),
        rs.getLong("size_bytes"),
        rs.getString("status"),
        rs.getTimestamp("created_at").toInstant());
  }
}
