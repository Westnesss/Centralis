package com.centralis.api.documents;

/** SQL used by JdbcDocumentRepository. */
final class DocumentSql {

  static final String RESERVE_QUOTA =
      "UPDATE quotas SET used_documents = used_documents + 1, used_bytes = used_bytes + ?, "
          + "updated_at = now() WHERE user_id = ? AND used_documents + 1 <= max_documents "
          + "AND used_bytes + ? <= max_bytes";

  static final String INSERT_DOCUMENT =
      "INSERT INTO documents (id, owner_id, title, file_name, size_bytes, status, created_at) "
          + "VALUES (?, ?, ?, ?, ?, ?, ?)";

  static final String SELECT_DOCUMENTS =
      "SELECT id, owner_id, title, file_name, size_bytes, status, created_at "
          + "FROM documents WHERE owner_id = ? ORDER BY created_at DESC";

  static final String SELECT_QUOTA =
      "SELECT max_documents, used_documents, max_bytes, used_bytes FROM quotas WHERE user_id = ?";

  private DocumentSql() {}
}
