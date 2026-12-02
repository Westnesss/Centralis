package com.centralis.api.documents;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

/** Default store (no database). Quota limits come from app.quota.* properties. */
@Repository
@Profile("!postgres")
public class InMemoryDocumentRepository implements DocumentRepository {

  private final Map<UUID, List<DocumentRecord>> byOwner = new ConcurrentHashMap<>();
  private final long maxDocuments;
  private final long maxBytes;

  public InMemoryDocumentRepository(
      @Value("${app.quota.max-documents}") long maxDocuments,
      @Value("${app.quota.max-bytes}") long maxBytes) {
    this.maxDocuments = maxDocuments;
    this.maxBytes = maxBytes;
  }

  @Override
  public synchronized boolean insertWithinQuota(DocumentRecord document) {
    List<DocumentRecord> owned = byOwner.computeIfAbsent(document.ownerId(), k -> new ArrayList<>());
    long usedBytes = owned.stream().mapToLong(DocumentRecord::sizeBytes).sum();
    if (owned.size() + 1 > maxDocuments || usedBytes + document.sizeBytes() > maxBytes) {
      return false;
    }
    owned.add(document);
    return true;
  }

  @Override
  public synchronized List<DocumentRecord> findByOwner(UUID ownerId) {
    return List.copyOf(byOwner.getOrDefault(ownerId, List.of()));
  }

  @Override
  public synchronized QuotaStatus getQuota(UUID ownerId) {
    List<DocumentRecord> owned = byOwner.getOrDefault(ownerId, List.of());
    long usedBytes = owned.stream().mapToLong(DocumentRecord::sizeBytes).sum();
    return new QuotaStatus(maxDocuments, owned.size(), maxBytes, usedBytes);
  }
}
