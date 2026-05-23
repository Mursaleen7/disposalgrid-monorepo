# Deindexing Scripts

Scripts to help find and deindex deleted pages from Google and Bing.

---

## 🚀 Quick Start (Recommended Path)

### Option 1: Automated with Google Search Console API

**Best for**: Comprehensive automated scanning

1. **Setup** (one-time):
   ```bash
   # Follow GSC_SETUP_GUIDE.md to get credentials.json
   npm install googleapis
   ```

2. **Run**:
   ```bash
   node scripts/gsc-find-old-urls.js
   ```

3. **Results**: Automatically finds old URLs, checks status, and creates deindexing lists

---

### Option 2: Manual Export (Simpler, No Setup)

**Best for**: Quick one-time check

1. **Export from Google Search Console** (see GSC_SETUP_GUIDE.md)
2. **Process**:
   ```bash
   node scripts/extract-search-console-csv.js your-export.csv
   node scripts/filter-old-patterns.js
   cp old-urls-found.txt urls-to-check.txt
   node scripts/check-404-urls.js
   ```

---

## 📚 All Available Scripts

### 1. Find Pages That Need Deindexing

#### Option A: Google Search Console API (Automated) ⭐ NEW

**File**: `gsc-find-old-urls.js`

Automatically fetches indexed pages from Google Search Console API and finds old patterns.

```bash
# One-time setup (see GSC_SETUP_GUIDE.md)
npm install googleapis

# Run
node scripts/gsc-find-old-urls.js
```

**Output**: 
- `old-urls-found.txt` - All old pattern URLs
- `urls-to-deindex-404.txt` - URLs returning 404
- `gsc-report.json` - Detailed report

**Setup Guide**: See `GSC_SETUP_GUIDE.md` for detailed instructions

---

#### Option B: Manual Export from Search Console

#### Option B: Manual Export from Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Navigate to **Pages** → **Not found (404)**
3. Click **Export** → Download CSV
4. Process the CSV:
   ```bash
   node scripts/extract-search-console-csv.js search-console-export.csv
   node scripts/filter-old-patterns.js
   ```

#### Option C: Generate URL Patterns

If you know the route patterns that were deleted:

```bash
node scripts/generate-url-patterns.js
```

This creates `generated-urls-to-check.txt` with potential URLs.

---

### 2. Verify Which URLs Return 404

```bash
# Copy your URL list
cp extracted-urls.txt urls-to-check.txt

# Or use generated patterns
cp generated-urls-to-check.txt urls-to-check.txt

# Check which URLs return 404
node scripts/check-404-urls.js
```

This creates:
- `404-urls.txt` - URLs that return 404/410 (need deindexing)
- `live-urls.txt` - URLs that are still live

---

### 3. Submit for Deindexing

#### Option A: IndexNow API (Bing/Yandex)

```bash
# Edit remove-urls-indexnow.js and add your API key
nano scripts/remove-urls-indexnow.js

# Add URLs from 404-urls.txt to the DELETED_URLS array
# Then run:
node scripts/remove-urls-indexnow.js
```

#### Option B: Manual Removal (Google)

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Navigate to **Removals** → **Temporary Removals**
3. Click **New Request**
4. Enter URLs from `404-urls.txt`
5. Submit

#### Option C: Manual Removal (Bing)

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Navigate to **URL Removal** → **Block URLs**
3. Enter URLs from `404-urls.txt`
4. Submit

---

## Scripts Overview

### `extract-search-console-csv.js`

Extracts URLs from Google Search Console CSV exports.

**Usage:**
```bash
node scripts/extract-search-console-csv.js your-export.csv
```

**Output:** `extracted-urls.txt`

---

### `generate-url-patterns.js`

Generates potential URLs based on deleted route patterns.

**Usage:**
```bash
node scripts/generate-url-patterns.js
```

**Output:** `generated-urls-to-check.txt`

**Note:** Edit the script to customize states, regions, and materials.

---

### `check-404-urls.js`

Checks a list of URLs to see which ones return 404.

**Usage:**
```bash
# Create urls-to-check.txt with one URL per line
node scripts/check-404-urls.js
```

**Input:** `urls-to-check.txt`

**Output:** 
- `404-urls.txt` - URLs returning 404/410
- `live-urls.txt` - URLs that are live

---

### `remove-urls-indexnow.js`

Submits deleted URLs to IndexNow API for deindexing.

**Usage:**
```bash
# 1. Edit the script and add your IndexNow API key
# 2. Add URLs to the DELETED_URLS array
# 3. Run:
node scripts/remove-urls-indexnow.js
```

---

## Complete Workflow Example

```bash
# Step 1: Export from Google Search Console
# (Download CSV manually from Search Console)

# Step 2: Extract URLs from CSV
node scripts/extract-search-console-csv.js Pages-Not_found_404-20260523.csv

# Step 3: Check which URLs return 404
cp extracted-urls.txt urls-to-check.txt
node scripts/check-404-urls.js

# Step 4: Review results
cat 404-urls.txt

# Step 5: Submit for deindexing via IndexNow
# Edit remove-urls-indexnow.js and add URLs from 404-urls.txt
node scripts/remove-urls-indexnow.js

# Step 6: Also submit manually in Search Console for faster removal
# Go to Google Search Console → Removals → New Request
```

---

## File Formats

### `urls-to-check.txt`
One URL per line:
```
https://disposalgrid.com/california/los-angeles/batteries
https://disposalgrid.com/texas/houston/electronics
https://disposalgrid.com/florida/miami/paint
```

### `404-urls.txt`
Same format - URLs that returned 404:
```
https://disposalgrid.com/california/los-angeles/batteries
https://disposalgrid.com/texas/houston/electronics
```

---

## Tips

### Finding Your IndexNow Key

```bash
ls ../public/*.txt
```

The filename (without .txt) is your API key.

### Checking Individual URLs

```bash
curl -I https://disposalgrid.com/old-page
```

Look for `HTTP/1.1 404` in the response.

### Bulk URL Check (Alternative)

```bash
while read url; do
  status=$(curl -o /dev/null -s -w "%{http_code}" "$url")
  echo "$url - $status"
done < urls-to-check.txt
```

---

## Troubleshooting

### "No URLs found in CSV"

Make sure the CSV has a column named "URL" or "Page". Check the first line of your CSV.

### "Rate limiting errors"

The scripts include delays between requests. If you still get rate limited, increase `DELAY_MS` in `check-404-urls.js`.

### "IndexNow returns error"

- Verify your API key matches the .txt file in /public/
- Ensure URLs are from your domain
- Check that keyLocation URL is accessible

---

## Additional Resources

- [Google Search Console Help](https://support.google.com/webmasters/answer/9689846)
- [Bing URL Removal Tool](https://www.bing.com/webmasters/help/url-removal-tool-8d6f3f8f)
- [IndexNow Documentation](https://www.indexnow.org/)
- [Full Deindexing Guide](../DEINDEXING_GUIDE.md)
- [Finding Deleted Pages Guide](../FIND_DELETED_PAGES.md)


---

## 🆕 New Scripts

### `gsc-find-old-urls.js`

**Automatically fetches indexed pages from Google Search Console API and finds old URL patterns.**

**Usage:**
```bash
# One-time setup
npm install googleapis
# Follow GSC_SETUP_GUIDE.md to get credentials.json

# Run
node scripts/gsc-find-old-urls.js
```

**Output:** 
- `old-urls-found.txt` - All old pattern URLs found
- `urls-to-deindex-404.txt` - URLs returning 404 (need deindexing)
- `gsc-report.json` - Detailed JSON report

**Features:**
- OAuth authentication with Google
- Fetches up to 25,000 indexed pages
- Automatically filters old URL patterns
- Checks HTTP status of old URLs
- Generates comprehensive reports

---

### `filter-old-patterns.js`

**Filters URLs to identify old patterns that should be deindexed.**

**Usage:**
```bash
# Create extracted-urls.txt with URLs (one per line)
node scripts/filter-old-patterns.js
```

**Input:** `extracted-urls.txt`

**Output:**
- `old-urls-found.txt` - URLs matching old patterns
- `new-urls-found.txt` - URLs matching new patterns

**Patterns Detected:**
- `/state/region/material` (3 segments)
- `/state/region` (2 segments)

**Patterns Excluded:**
- `/dispose-of/*` (new pattern)
- `/facility/*`, `/events/*`, `/search`, etc.

---

### `check-sitemap-status.js`

**Checks all URLs from your sitemap and categorizes by HTTP status.**

**Usage:**
```bash
node scripts/check-sitemap-status.js
```

**Output:**
- `urls-to-index.txt` - Pages returning 200 OK (should be indexed)
- `urls-to-deindex.txt` - Pages with 404/redirects (should be deindexed)
- `sitemap-status-report.json` - Complete status report

**Features:**
- Fetches sitemap automatically
- Follows redirects
- Categorizes by status code (200, 404, 307, etc.)
- Provides actionable recommendations

---

## 📖 Documentation

- **`GSC_SETUP_GUIDE.md`** - Complete guide for setting up Google Search Console API
- **`../DEINDEXING_GUIDE.md`** - Comprehensive deindexing strategies
- **`../FIND_DELETED_PAGES.md`** - Methods to find pages that need deindexing

---

## 🎯 Recommended Workflow for Your Site

Based on your URL structure change from `/state/region/material` to `/dispose-of/material/state/county`:

### Step 1: Find Old Indexed URLs

**Option A - Automated (Recommended)**:
```bash
npm install googleapis
node scripts/gsc-find-old-urls.js
```

**Option B - Manual**:
```bash
# Export from Search Console, then:
node scripts/extract-search-console-csv.js your-export.csv
node scripts/filter-old-patterns.js
```

### Step 2: Verify 404 Status

```bash
cp old-urls-found.txt urls-to-check.txt
node scripts/check-404-urls.js
```

### Step 3: Deindex

**Google** (fastest removal):
- Go to Search Console → Removals
- Use URL prefix: `https://disposalgrid.com/california/`
- Repeat for each state

**Bing** (via IndexNow):
```bash
# Edit remove-urls-indexnow.js with URLs from 404-urls.txt
node scripts/remove-urls-indexnow.js
```

### Step 4: Monitor

Run monthly to catch any remaining old URLs:
```bash
node scripts/gsc-find-old-urls.js
```

---

## 🔒 Security

**Important**: Never commit these files to git:
- `credentials.json` - OAuth credentials
- `token.json` - Access token
- `*.txt` - URL lists (may contain sensitive data)

Add to `.gitignore`:
```
credentials.json
token.json
*-urls*.txt
gsc-report.json
```
