#!/usr/bin/env bash
set -euo pipefail

ENV_TAG="${1:-}"
DOCKERHUB_USER="${DOCKERHUB_USERNAME:-alexander280201}"

if [[ "$ENV_TAG" != "qa" && "$ENV_TAG" != "prod" ]]; then
  echo "Usage: ./deploy.sh <qa|prod>"
  exit 1
fi

echo "=== Deploying Centralis ($ENV_TAG) from $DOCKERHUB_USER ==="

docker pull "${DOCKERHUB_USER}/centralis-api:${ENV_TAG}"
docker pull "${DOCKERHUB_USER}/centralis-web:${ENV_TAG}"

docker stop centralis-web centralis-api 2>/dev/null || true
docker rm centralis-web centralis-api 2>/dev/null || true

docker run -d --restart unless-stopped \
  --name centralis-api \
  -p 8080:8080 \
  --env-file ~/.env \
  "${DOCKERHUB_USER}/centralis-api:${ENV_TAG}"

docker run -d --restart unless-stopped \
  --name centralis-web \
  -p 80:80 \
  "${DOCKERHUB_USER}/centralis-web:${ENV_TAG}"

echo "Waiting for API health check..."
sleep 8
curl -fsS http://localhost:8080/actuator/health && echo -e "\nDeployment ($ENV_TAG) successful!"
