# Google Search Console API Setup Guide

This guide will help you set up the Google Search Console API to find and deindex old URLs.

---

## Option 1: Using Google Search Console API (Automated)

### Step 1: Enable the API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Click **"Enable APIs and Services"**
4. Search for **"Google Search Console API"**
5. Click **"Enable"**

### Step 2: Create OAuth Credentials

1. In Google Cloud Console, go to **"Credentials"**
2. Click **"Create Credentials"** → **"OAuth client ID"**
3. If prompted, configure the OAuth consent screen:
   - User Type: **External**
   - App name: **DisposalGrid URL Manager**
   - User support email: Your email
   - Developer contact: Your email
   - Click **"Save and Continue"**
   - Scopes: Skip this step
   - Test users: Add your email
   - Click **"Save and Continue"**
4. Back to Create OAuth client ID:
   - Application type: **Desktop app**
   - Name: **DisposalGrid Desktop Client**
   - Click **"Create"**
5. Click **"Download JSON"**
6. Rename the downloaded file to `credentials.json`
7. Move it to `disposalgrid-monorepo/site/scripts/`

### Step 3: Install Dependencies

```bash
cd disposalgrid-monorepo/site
npm install googleapis
```

### Step 4: Run the Script

```bash
node scripts/gsc-find-old-urls.js
```

The script will:
1. Open a browser for OAuth authorization
2. Fetch all indexed pages from Google Search Console
3. Filter URLs matching old patterns
4. Check which ones return 404
5. Save results to files

### Step 5: Review Results

The script creates these files:
- `old-urls-found.txt` - All old pattern URLs found
- `urls-to-deindex-404.txt` - URLs that return 404 (need deindexing)
- `gsc-report.json` - Detailed report

---

## Option 2: Manual Export (Simpler, No API Setup)

If you don't want to set up the API, you can manually export from Search Console:

### Step 1: Export from Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your property: **disposalgrid.com**
3. Navigate to **Pages** (left sidebar)
4. Scroll to **"Why pages are indexed"** section
5. Click on any status (e.g., "Indexed, not submitted in sitemap")
6. Click **"Export"** → Download CSV
7. Repeat for all statuses to get complete list

### Step 2: Process the Export

Save the CSV file as `search-console-export.csv` in the scripts directory, then run:

```bash
node scripts/extract-search-console-csv.js search-console-export.csv
```

This will extract all URLs to `extracted-urls.txt`

### Step 3: Filter Old Patterns

```bash
node scripts/filter-old-patterns.js
```

This will filter URLs matching old patterns and save to `old-urls-found.txt`

### Step 4: Check Status

```bash
cp old-urls-found.txt urls-to-check.txt
node scripts/check-404-urls.js
```

This creates `404-urls.txt` with URLs that need deindexing.

---

## Option 3: Using Search Operators (Quickest)

### Step 1: Search Google

Use these search operators in Google:

```
site:disposalgrid.com/california
site:disposalgrid.com/texas
site:disposalgrid.com/florida
site:disposalgrid.com/new-york
site:disposalgrid.com/illinois
```

### Step 2: Manually Collect URLs

Copy URLs from search results that match old patterns:
- `/state/region/material`
- `/state/region`

### Step 3: Create List

Save URLs to `old-urls-manual.txt`, one per line

### Step 4: Check and Deindex

```bash
cp old-urls-manual.txt urls-to-check.txt
node scripts/check-404-urls.js
```

---

## Deindexing Methods

Once you have the list of 404 URLs, use these methods:

### Method 1: Google Search Console Removal Tool

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Navigate to **Removals** → **Temporary Removals**
3. Click **"New Request"**
4. Enter URL or URL prefix
5. Click **"Next"** → **"Submit Request"**

**Tip**: Use URL prefix for bulk removal:
- `https://disposalgrid.com/california/` removes all California URLs
- `https://disposalgrid.com/texas/` removes all Texas URLs

### Method 2: IndexNow API (Bing/Yandex)

1. Edit `scripts/remove-urls-indexnow.js`
2. Add your IndexNow API key
3. Add URLs from `404-urls.txt` to the `DELETED_URLS` array
4. Run:
   ```bash
   node scripts/remove-urls-indexnow.js
   ```

### Method 3: Bing Webmaster Tools

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Navigate to **URL Removal** → **Block URLs**
3. Enter URLs or URL prefix
4. Submit

---

## Troubleshooting

### "credentials.json not found"
- Make sure you downloaded the OAuth credentials
- Rename the file to exactly `credentials.json`
- Place it in the `scripts/` directory

### "Error 403: Access forbidden"
- Verify you have access to the property in Search Console
- Make sure the API is enabled in Google Cloud Console
- Check that your OAuth consent screen is configured

### "No data returned"
- The property might be new (< 3 days old)
- Try adjusting the date range in the script
- Verify the SITE_URL format (use `sc-domain:disposalgrid.com` or `https://www.disposalgrid.com/`)

### "Rate limit exceeded"
- The script includes delays between requests
- If you hit limits, wait a few minutes and try again

---

## Recommended Workflow

**For best results, use this order:**

1. **Week 1**: Use Option 2 (Manual Export) to get a quick list
2. **Week 2**: Set up Option 1 (API) for automated monitoring
3. **Ongoing**: Run the API script monthly to catch new old URLs

---

## Security Notes

- `credentials.json` contains sensitive data - **DO NOT commit to git**
- `token.json` is auto-generated - **DO NOT commit to git**
- Add both to `.gitignore`:
  ```
  credentials.json
  token.json
  ```

---

## Need Help?

- [Google Search Console API Documentation](https://developers.google.com/webmaster-tools/search-console-api-original)
- [OAuth 2.0 Setup Guide](https://developers.google.com/identity/protocols/oauth2)
- [Search Console Help](https://support.google.com/webmasters/)
