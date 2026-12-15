#!/usr/bin/env bash
# Release or roll back: ./deploy.sh sha-abc1234   (tags are listed in the GitHub Actions run summary)
# Pulls the image, restarts the site, and waits until it reports healthy.
set -euo pipefail
cd "$(dirname "$0")"

tag="${1:?usage: ./deploy.sh <image tag, e.g. sha-abc1234>}"
[[ "$tag" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "invalid tag: $tag" >&2; exit 1; }

previous="$(sed -n 's/^IMAGE_TAG=//p' .env 2>/dev/null || true)"
echo "Deploying $tag (previous: ${previous:-none})"

IMAGE_TAG="$tag" docker compose pull web
IMAGE_TAG="$tag" docker compose up -d --wait --wait-timeout 90 web

echo "IMAGE_TAG=$tag" > .env
docker image prune -f >/dev/null
echo "Live: $tag. Roll back with: ./deploy.sh ${previous:-<previous tag>}"
