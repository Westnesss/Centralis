# Centralis — AWS Academy Infrastructure (CENT-86)

- **Region:** `us-east-1` (N. Virginia)
- **IAM Role:** `LabRole` / `LabInstanceProfile`
- **Security Groups:** `centralis-alb-sg` (`sg-0661d1e96df2d53de`), `centralis-ec2-sg` (`sg-0b1b2ea2d531b935d`)
- **QA Environment (`test` branch):**
  - Static Web (S3): `http://centralis-web-qa-279204838745.s3-website-us-east-1.amazonaws.com`
  - EC2 Backend (`t3.small`): `centralis-ec2-qa` (`i-02a8176131261c7e6`), Elastic IP `184.198.157.43` (SSH only)
  - ALB DNS: `http://centralis-alb-qa-84135005.us-east-1.elb.amazonaws.com`
  - API Gateway: `https://eb3nns9gvk.execute-api.us-east-1.amazonaws.com`
- **Production Environment (`main` branch):**
  - Static Web (S3): `http://centralis-web-prod-279204838745.s3-website-us-east-1.amazonaws.com`
  - EC2 Backend (`t3.small`): `centralis-ec2-prod` (`i-0d1f597ff1967badc`), Elastic IP `44.205.25.149` (SSH only)
  - ALB DNS: `http://centralis-alb-prod-250721904.us-east-1.elb.amazonaws.com`
  - API Gateway: `https://8r6gr6ygl6.execute-api.us-east-1.amazonaws.com`
