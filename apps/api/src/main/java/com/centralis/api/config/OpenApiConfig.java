package com.centralis.api.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** OpenAPI metadata and the bearer-token security scheme shown in Swagger UI. */
@Configuration
public class OpenApiConfig {

  private static final String BEARER = "bearerAuth";

  @Bean
  public OpenAPI centralisOpenApi() {
    Info info =
        new Info()
            .title("Centralis API")
            .version("0.2.0")
            .description("Authentication and document upload (with storage quota) endpoints.");
    SecurityScheme bearer =
        new SecurityScheme()
            .type(SecurityScheme.Type.HTTP)
            .scheme("bearer")
            .bearerFormat("Signed token")
            .description("Token returned by /api/auth/register and /api/auth/login");
    return new OpenAPI().info(info).components(new Components().addSecuritySchemes(BEARER, bearer));
  }

  /** Marks the document endpoints as protected so Swagger UI sends the token. */
  @Bean
  public OpenApiCustomizer documentsSecurityCustomizer() {
    return openApi ->
        openApi
            .getPaths()
            .forEach(
                (path, item) -> {
                  if (path.startsWith("/api/documents")) {
                    item.readOperations()
                        .forEach(op -> op.addSecurityItem(new SecurityRequirement().addList(BEARER)));
                  }
                });
  }
}
