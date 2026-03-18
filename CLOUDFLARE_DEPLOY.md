# Deploy to Cloudflare Workers

## Quick Deploy

```bash
# 1. Install Wrangler CLI
npm install -g wrangler

# 2. Login to Cloudflare
wrangler login

# 3. Set your Synthetic API key as a secret
wrangler secret put SYNTHETIC_API_KEY
# Enter: syn_bd04f338bce4cf3215eccc752a67ea46

# 4. Create KV namespace
wrangler kv:namespace create TRACKS_KV

# 5. Update wrangler.toml with the KV ID from step 4

# 6. Deploy
wrangler deploy
```

## What Changed

- **AI Generation**: Now uses server-side API with secure Synthetic API key
- **Tracks Storage**: Cloudflare KV instead of localStorage
- **Cross-device**: Access your tracks from any browser
- **No API key in UI**: Key is stored securely in Cloudflare secrets

## Features

| Feature | Before | After |
|---------|--------|-------|
| Storage | localStorage (5MB) | Cloudflare KV (up to 1GB) |
| Persistence | Device only | Cross-device sync |
| AI API Key | Client-side | Server-side (secure) |
| Availability | Single device | 300+ edge locations |

## Environment Variables

Set these in Cloudflare:

- `SYNTHETIC_API_KEY` - Your Synthetic API key (secret)
- `TRACKS_KV` - KV namespace for track storage

## Testing Locally

```bash
npm run dev
# or
wrangler dev
```

Note: Local dev uses localStorage fallback since KV isn't available locally.
