#!/bin/bash
# Upload samples to Cloudflare R2
# Run: ./upload-to-r2.sh

set -e

echo "📤 Uploading samples to R2..."

# Check if rclone is installed
if ! command -v rclone &> /dev/null; then
    echo "Installing rclone..."
    curl https://rclone.org/install.sh | sudo bash
fi

# Configure rclone if needed
if ! rclone config show | grep -q "dub-samples"; then
    echo "Please configure rclone first:"
    echo "  rclone config"
    echo "  Name: dub-samples"
    echo "  Type: s3"
    echo "  Provider: Cloudflare"
    echo "  Access Key: YOUR_ACCESS_KEY"
    echo "  Secret Key: YOUR_SECRET_KEY"
    echo "  Endpoint: https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com"
fi

# Upload samples
echo "Uploading to R2..."
rclone copy ./samples dub-samples:dub-samples --progress

echo "✅ Upload complete!"
echo ""
echo "Sample URLs are now:"
echo "  https://samples.dub.jtstack.net/{category}/{filename}"
