cat << 'EOF' > infra/aws/README.md
# Centralis — AWS Academy Infrastructure (CENT-64)

- **Region:** `us-east-1` (N. Virginia)
- **IAM Role:** `LabRole` / `LabInstanceProfile`
- **QA Environment (`test` branch):**
  - Instance: `centralis-ec2-qa` (`i-0e20e415109d567a8`, `t3.small`)
  - Elastic IP: `34.192.171.95`
  - ALB DNS: `http://centralis-alb-qa-387455905.us-east-1.elb.amazonaws.com`
  - API Gateway: `https://wh9mfiqce3.execute-api.us-east-1.amazonaws.com`
- **Production Environment (`main` branch):**
  - Instance: `centralis-ec2-prod` (`i-07302c28081849724`, `t3.small`)
  - Elastic IP: `34.200.33.132`
  - ALB DNS: `http://centralis-alb-prod-54472196.us-east-1.elb.amazonaws.com`
  - API Gateway: `https://swc0qw85tf.execute-api.us-east-1.amazonaws.com`
EOF