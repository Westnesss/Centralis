package com.centralis.api.documents;

import java.time.Instant;
import java.util.UUID;

public record DocumentResponse(
    UUID id, String title, String fileName, long sizeBytes, String status, Instant createdAt) {

  public static DocumentResponse from(DocumentRecord record) {
    return new DocumentResponse(
        record.id(),
        record.title(),
        record.fileName(),
        record.sizeBytes(),
        record.status(),
        record.createdAt());
  }
}
