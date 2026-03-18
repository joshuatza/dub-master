#!/bin/bash

# Dub Master Cloudflare Deployment Script
# Usage: ./deploy.sh [environment]

set -e

ENV=${1:-production}
echo "🎵 Dub Master - Cloudflare Deployment"
echo "Environment: $ENV"
echo ""

# Check for wrangler
if ! command -v wrangler &> /dev/null; then
    echo "❌ Wrangler CLI not found. Installing..."
    npm install -g wrangler
fi

# Check login status
echo "🔑 Checking Cloudflare authentication..."
if ! wrangler whoami &> /dev/null; then
    echo "⚠️  Not logged in. Running wrangler login..."
    wrangler login
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build the project
echo "🔨 Building project..."
npm run build

# Deploy to Cloudflare
echo "🚀 Deploying to Cloudflare Workers..."
if [ "$ENV" = "production" ]; then
    wrangler deploy
else
    wrangler deploy --env "$ENV"
fi

# Get deployment URL
DEPLOYMENT_URL=$(wrangler deployment list | head -1 | grep -o 'https://[^ ]*' || echo "")

echo ""
echo "✅ Deployment complete!"
echo ""
if [ -n "$DEPLOYMENT_URL" ]; then
    echo "🌐 URL: $DEPLOYMENT_URL"
fi
echo ""
echo "Next steps:"
echo "  1. Set up your KV namespace: wrangler kv:namespace create TRACKS_KV"
echo "  2. Add your Synthetic API key in the UI"
echo "  3. Generate some tracks!"
echo ""
