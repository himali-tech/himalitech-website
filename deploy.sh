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

aws s3 sync . "s3://$BUCKET/" --delete --cache-control "public, max-age=300" \
  --exclude ".git/*" --exclude "infra/*" --exclude "deploy.sh" --exclude "README.md" --exclude "CNAME" --exclude ".DS_Store"
aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" --query Invalidation.Id --output text
