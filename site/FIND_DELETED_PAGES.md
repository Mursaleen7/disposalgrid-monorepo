# How to Find Pages That Need to Be Deindexed

## Overview
This guide shows you how to identify pages that are indexed in Google/Bing but no longer exist on your site (404 pages).

---

## Method 1: Google Search Console (Recommended)

### Step 1: Export All Indexed Pages

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your property: **disposalgrid.com**
3. Navigate to: **Pages** (in the left sidebar under "Indexing")
4. Scroll down to **"Why pages aren't indexed"** section
5. Click on **"Not found (404)"** - This shows pages Google tried to index but got 404
6. Click **"Export"** button (top right) → Download as CSV or Google Sheets

### Step 2: Export All Valid Pages (Optional)

1. In the same **Pages** report
2. Look at **"Why pages are indexed"** section
3. Click on each status (e.g., "Indexed, not submitted in sitemap")
4. Export each list
5. Combine all exports to get complete list of indexed pages

### Step 3: Check Coverage Report

1. Navigate to: **Coverage** (older Search Console interface) or **Pages**
2. Look for:
   - **"Not found (404)"** - Pages returning 404
   - **"Soft 404"** - Pages that look like 404s
   - **"Submitted URL not found (404)"** - Sitemap URLs that 404
3. Export these lists

---

## Method 2: Bing Webmaster Tools

### Step 1: Check URL Inspection

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Select your site: **disposalgrid.com**
3. Navigate to: **URL Inspection**
4. Check individual URLs to see if they return 404

### Step 2: Check Crawl Errors

1. Navigate to: **Diagnostics & Tools** → **Crawl Control**
2. Look for **404 errors** in the crawl report
3. Export the list of 404 URLs

### Step 3: Check Index Explorer

1. Navigate to: **Reports & Data** → **Index Explorer**
2. Review all indexed pages
3. Compare with your current sitemap

---

## Method 3: Site Search Operators

### Google Site Search

Use these search operators in Google:

```
site:disposalgrid.com
```

This shows all indexed pages. Manually check or use a scraper to collect URLs.

### Advanced Operators

```
site:disposalgrid.com inurl:california
site:disposalgrid.com inurl:region
site:disposalgrid.com inurl:batteries
```

Target specific URL patterns you know were deleted.

### Bing Site Search

Same operators work in Bing:

```
site:disposalgrid.com
```

---

## Method 4: Compare Sitemap vs Indexed Pages

### Step 1: Get Your Current Sitemap

```bash
curl https://disposalgrid.com/sitemap.xml > current-sitemap.xml
```

Or visit: https://disposalgrid.com/sitemap.xml

### Step 2: Extract URLs from Sitemap

Create a script to extract all URLs:

```bash
# Extract URLs from sitemap
grep -oP '(?<=<loc>)[^<]+' current-sitemap.xml > current-urls.txt
```

### Step 3: Get Indexed URLs from Search Console

1. Export indexed pages from Google Search Console (see Method 1)
2. Save as `indexed-urls.csv`

### Step 4: Compare Lists

```bash
# Find URLs that are indexed but not in current sitemap
comm -13 <(sort current-urls.txt) <(sort indexed-urls.txt) > to-deindex.txt
```

---

## Method 5: Automated Crawl & Check Script

I'll create a Node.js script that:
1. Fetches your sitemap
2. Gets indexed URLs from a list
3. Checks each URL for 404 status
4. Outputs URLs that need deindexing

---

## Method 6: Check Server Logs

### Apache/Nginx Logs

Look for 404 requests from Googlebot/Bingbot:

```bash
# Check for Googlebot 404s
grep "Googlebot" /var/log/nginx/access.log | grep " 404 "

# Check for Bingbot 404s
grep "bingbot" /var/log/nginx/access.log | grep " 404 "
```

### Vercel/Netlify Logs

Check your hosting platform's analytics for 404 errors.

---

## Quick Action Plan

### For Your Deleted Routes

Based on your recent deletions, these URL patterns likely need deindexing:

#### Pattern 1: State/Region/Material Pages
```
https://disposalgrid.com/[state]/[region]/[material]
```

Examples:
- `https://disposalgrid.com/california/los-angeles/batteries`
- `https://disposalgrid.com/texas/houston/electronics`
- `https://disposalgrid.com/new-york/new-york-city/paint`

#### Pattern 2: State/Region Pages
```
https://disposalgrid.com/[state]/[region]
```

Examples:
- `https://disposalgrid.com/california/los-angeles`
- `https://disposalgrid.com/texas/houston`
- `https://disposalgrid.com/florida/miami`

### How to Find All Instances

1. **Google Search Console**:
   ```
   Go to Pages → Filter by URL pattern
   Search for: /california/
   Search for: /texas/
   Search for: /new-york/
   ```

2. **Google Site Search**:
   ```
   site:disposalgrid.com inurl:/california/
   site:disposalgrid.com inurl:/texas/
   site:disposalgrid.com inurl:/florida/
   ```

3. **Bing Site Search**:
   ```
   site:disposalgrid.com california
   site:disposalgrid.com texas
   ```

---

## Automated Solution

I've created scripts in the `scripts/` folder:

### 1. `check-404-urls.js`
Checks a list of URLs and identifies which return 404

### 2. `extract-indexed-urls.js`
Helps process exported CSV from Search Console

### 3. `remove-urls-indexnow.js`
Submits 404 URLs to IndexNow for deindexing

---

## Step-by-Step Workflow

### Week 1: Discovery

1. ✅ Export 404 pages from Google Search Console
2. ✅ Export 404 pages from Bing Webmaster Tools
3. ✅ Run site search operators to find old URL patterns
4. ✅ Create master list of URLs to deindex

### Week 2: Deindexing

1. ✅ Submit removal requests in Google Search Console (urgent ones)
2. ✅ Submit removal requests in Bing Webmaster Tools
3. ✅ Run IndexNow script with 404 URLs
4. ✅ Verify URLs return proper 404 status codes

### Week 3-4: Monitoring

1. ✅ Check Google Search Console weekly for deindexing progress
2. ✅ Monitor "Not found (404)" count - should increase then decrease
3. ✅ Run site searches to verify pages are gone
4. ✅ Check Bing index status

---

## Expected Timeline

| Method | Time to Deindex |
|--------|----------------|
| Google Search Console Removal Tool | 24 hours (temporary) |
| Bing URL Removal Tool | 24-48 hours |
| IndexNow API | 24-48 hours (Bing/Yandex) |
| Natural 404 Deindexing (Google) | 2-4 weeks |
| Natural 404 Deindexing (Bing) | 1-2 weeks |

---

## Tools & Resources

### Online Tools

1. **Screaming Frog SEO Spider** (Free up to 500 URLs)
   - Crawl your site
   - Compare with indexed pages
   - Find orphaned URLs

2. **Google Search Console**
   - Primary source for indexed pages
   - Shows 404 errors
   - Removal tool

3. **Bing Webmaster Tools**
   - Bing's indexed pages
   - URL inspection
   - Removal tool

4. **Sitebulb** (Paid)
   - Advanced crawling
   - Compare crawls over time

### Command Line Tools

```bash
# Check if URL returns 404
curl -I https://disposalgrid.com/old-page

# Bulk check URLs
while read url; do
  status=$(curl -o /dev/null -s -w "%{http_code}" "$url")
  echo "$url - $status"
done < urls.txt
```

---

## Common Mistakes to Avoid

❌ **Don't redirect 404s to homepage** - This creates "soft 404s" and delays deindexing

❌ **Don't block 404s in robots.txt** - Search engines need to see the 404 to deindex

❌ **Don't return 200 status for deleted pages** - Must return 404 or 410

✅ **Do return proper 404 status codes**

✅ **Do use 410 (Gone) for permanently deleted pages** - Faster deindexing

✅ **Do remove URLs from sitemap**

✅ **Do submit removal requests for urgent cases**

---

## Next Steps

1. Start with Google Search Console export (easiest)
2. Use the scripts I've created to check URLs
3. Create a master list of URLs to deindex
4. Follow the deindexing workflow
5. Monitor progress weekly

Need help with any specific step? Let me know!
