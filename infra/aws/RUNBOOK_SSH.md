# Live Production SSH Deployment Runbook (CENT-65)

Execute via SSH on `centralis-ec2-prod` (`34.200.33.132`) after merging `test` into `main`:

```bash
ssh -i ~/.ssh/centralis-key.pem ubuntu@34.200.33.132

docker stop centralis-web centralis-api || true
docker rm centralis-web centralis-api || true
docker pull alexander280201/centralis-web:prod
docker pull alexander280201/centralis-api:prod
docker run -d --restart unless-stopped --name centralis-api -p 8080:8080 --env-file ~/.env alexander280201/centralis-api:prod
docker run -d --restart unless-stopped --name centralis-web -p 80:80 alexander280201/centralis-web:prod