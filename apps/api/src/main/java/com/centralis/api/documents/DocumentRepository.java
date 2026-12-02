package com.centralis.api.documents;

import java.util.List;
import java.util.UUID;

public interface DocumentRepository {

  /** Atomically reserves quota and stores the metadata. Returns false when over quota. */
  boolean insertWithinQuota(DocumentRecord document);

  List<DocumentRecord> findByOwner(UUID ownerId);

  QuotaStatus getQuota(UUID ownerId);
}
