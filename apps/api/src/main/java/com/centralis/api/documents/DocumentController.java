package com.centralis.api.documents;

import com.centralis.api.auth.BearerAuth;
import io.swagger.v3.oas.annotations.Parameter;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

  private static final String AUTH = "Authorization";

  private final DocumentService documentService;
  private final BearerAuth bearerAuth;

  public DocumentController(DocumentService documentService, BearerAuth bearerAuth) {
    this.documentService = documentService;
    this.bearerAuth = bearerAuth;
  }

  @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @ResponseStatus(HttpStatus.CREATED)
  public DocumentResponse upload(
      @Parameter(hidden = true) @RequestHeader(value = AUTH, required = false) String authorization,
      @RequestParam("file") MultipartFile file,
      @RequestParam(value = "title", required = false) String title) {
    var userId = bearerAuth.requireUserId(authorization);
    return DocumentResponse.from(documentService.upload(userId, file, title));
  }

  @GetMapping
  public List<DocumentResponse> list(
      @Parameter(hidden = true) @RequestHeader(value = AUTH, required = false) String authorization) {
    var userId = bearerAuth.requireUserId(authorization);
    return documentService.list(userId).stream().map(DocumentResponse::from).toList();
  }

  @GetMapping("/quota")
  public QuotaStatus quota(
      @Parameter(hidden = true) @RequestHeader(value = AUTH, required = false) String authorization) {
    return documentService.quota(bearerAuth.requireUserId(authorization));
  }
}
