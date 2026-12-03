#!/usr/bin/env bash
set -euo pipefail

echo "=== Centralis AWS Infrastructure Health Check (CENT-54) ==="

ENDPOINTS=(
  "QA_WEB_EIP|http://34.192.171.95"
  "QA_API_EIP|http://34.192.171.95:8080/actuator/health"
  "QA_ALB_API|http://centralis-alb-qa-387455905.us-east-1.elb.amazonaws.com:8080/actuator/health"
  "QA_APIGW|https://wh9mfiqce3.execute-api.us-east-1.amazonaws.com/actuator/health"
  "PROD_WEB_EIP|http://34.200.33.132"
  "PROD_API_EIP|http://34.200.33.132:8080/actuator/health"
  "PROD_ALB_API|http://centralis-alb-prod-54472196.us-east-1.elb.amazonaws.com:8080/actuator/health"
  "PROD_APIGW|https://swc0qw85tf.execute-api.us-east-1.amazonaws.com/actuator/health"
)

FAILED=0
for item in "${ENDPOINTS[@]}"; do
  NAME="${item%%|*}"
  URL="${item##*|}"
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$URL" || true)
  if [ "$STATUS" = "200" ]; then
    echo "[OK]   $NAME -> $URL ($STATUS)"
  else
    echo "[FAIL] $NAME -> $URL (HTTP $STATUS)"
    FAILED=1
  fi
done

exit $FAILED
