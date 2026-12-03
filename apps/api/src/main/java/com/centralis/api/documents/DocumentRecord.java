package com.centralis.api.documents;

import java.time.Instant;
import java.util.UUID;

public record DocumentRecord(
    UUID id,
    UUID ownerId,
    String title,
    String fileName,
    long sizeBytes,
    String status,
    Instant createdAt) {}
