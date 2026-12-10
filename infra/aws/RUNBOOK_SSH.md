# Live Production SSH Deployment Runbook (CENT-86)

Execute via SSH on `centralis-ec2-prod` (`44.205.25.149`) after promoting `test` into `main`:

```bash
ssh -i ~/.ssh/labsuser.pem ubuntu@44.205.25.149

export DOCKERHUB_USERNAME=bryanflores001
export IMAGE_TAG=prod

docker stop centralis-web 2>/dev/null || true
docker rm centralis-web 2>/dev/null || true

docker compose pull api
docker compose up -d --no-deps --force-recreate postgres chromadb api
docker ps
curl -s http://localhost:8080/actuator/health
```
