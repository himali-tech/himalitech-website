#!/usr/bin/env bash
# Upload the site to S3 and clear the CloudFront cache.
# Runs with the default (developer) AWS profile. Needs the himalitech-website stack in us-east-1.
set -euo pipefail
cd "$(dirname "$0")"

out() {
  aws cloudformation describe-stacks --region us-east-1 --stack-name himalitech-website \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}
BUCKET=$(out BucketName)
DIST=$(out DistributionId)

aws s3 cp index.html "s3://$BUCKET/index.html" --content-type "text/html; charset=utf-8" --cache-control "public, max-age=300"
aws s3 cp styles.css "s3://$BUCKET/styles.css" --content-type "text/css; charset=utf-8" --cache-control "public, max-age=300"
aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" --query Invalidation.Id --output text
