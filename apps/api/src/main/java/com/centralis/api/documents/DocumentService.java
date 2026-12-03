package com.centralis.api.documents;

import com.centralis.api.error.ApiException;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class DocumentService {

  private static final byte[] PDF_MAGIC = "%PDF-".getBytes(StandardCharsets.US_ASCII);
  private static final int MAX_TITLE_LENGTH = 200;

  private final DocumentRepository repository;
  private final LocalFileStorage storage;

  public DocumentService(DocumentRepository repository, LocalFileStorage storage) {
    this.repository = repository;
    this.storage = storage;
  }

  public DocumentRecord upload(UUID userId, MultipartFile file, String title) {
    byte[] content = readPdf(file);
    String fileName = cleanFileName(file.getOriginalFilename());
    UUID id = UUID.randomUUID();
    DocumentRecord record =
        new DocumentRecord(
            id, userId, cleanTitle(title, fileName), fileName, content.length, "UPLOADED", Instant.now());

    storage.save(userId, id, content);
    boolean stored;
    try {
      stored = repository.insertWithinQuota(record);
    } catch (RuntimeException e) {
      storage.delete(userId, id);
      throw e;
    }
    if (!stored) {
      storage.delete(userId, id);
      throw new ApiException(HttpStatus.PAYLOAD_TOO_LARGE, "Storage quota exceeded");
    }
    return record;
  }

  public List<DocumentRecord> list(UUID userId) {
    return repository.findByOwner(userId);
  }

  public QuotaStatus quota(UUID userId) {
    return repository.getQuota(userId);
  }

  private byte[] readPdf(MultipartFile file) {
    if (file == null || file.isEmpty()) {
      throw new ApiException(HttpStatus.BAD_REQUEST, "A non-empty PDF file is required");
    }
    byte[] bytes;
    try {
      bytes = file.getBytes();
    } catch (IOException e) {
      throw new ApiException(HttpStatus.BAD_REQUEST, "Could not read the uploaded file");
    }
    boolean isPdf =
        bytes.length >= PDF_MAGIC.length
            && Arrays.equals(Arrays.copyOf(bytes, PDF_MAGIC.length), PDF_MAGIC);
    if (!isPdf) {
      throw new ApiException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Only PDF files are accepted");
    }
    return bytes;
  }

  private static String cleanFileName(String original) {
    if (original == null || original.isBlank()) {
      return "document.pdf";
    }
    return original.replaceAll("[\\\\/]+", "_").trim();
  }

  private static String cleanTitle(String title, String fileName) {
    String value = (title == null || title.isBlank()) ? fileName : title.trim();
    return value.length() > MAX_TITLE_LENGTH ? value.substring(0, MAX_TITLE_LENGTH) : value;
  }
}
