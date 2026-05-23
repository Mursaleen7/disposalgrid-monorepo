# Deindexing Old URLs - Summary & Action Plan

## 🎯 The Situation

Your site changed URL structure:
- **OLD**: `/california/los-angeles/batteries` → Returns 404
- **NEW**: `/dispose-of/batteries/ca/los-angeles` → Works perfectly

**Problem**: Google and Bing may still have the OLD URLs indexed, even though they now return 404 errors.

---

## ✅ What We've Created

### 1. Automated Google Search Console Script
**File**: `scripts/gsc-find-old-urls.js`

- Connects to Google Search Console API
- Fetches all indexed pages automatically
- Filters old URL patterns
- Checks which ones return 404
- Creates deindexing lists

### 2. Manual Processing Scripts
**Files**: 
- `scripts/filter-old-patterns.js` - Filter old patterns from any URL list
- `scripts/check-sitemap-status.js` - Check all sitemap URLs
- `scripts/check-404-urls.js` - Verify 404 status
- `scripts/extract-search-console-csv.js` - Process CSV exports

### 3. Deindexing Script
**File**: `scripts/remove-urls-indexnow.js`

- Submits URLs to IndexNow API
- Notifies Bing/Yandex immediately
- Speeds up deindexing process

### 4. Documentation
**Files**:
- `scripts/GSC_SETUP_GUIDE.md` - Complete API setup guide
- `scripts/README.md` - All scripts documentation
- `DEINDEXING_GUIDE.md` - Comprehensive strategies
- `FIND_DELETED_PAGES.md` - Finding methods

---

## 🚀 Quick Start (Choose One Path)

### Path A: Automated (Recommended)

**Best for**: Comprehensive, automated scanning

```bash
# 1. One-time setup (15 minutes)
cd disposalgrid-monorepo/site
npm install googleapis
# Follow GSC_SETUP_GUIDE.md to get credentials.json

# 2. Run the script
node scripts/gsc-find-old-urls.js

# 3. Review results
cat old-urls-found.txt
cat urls-to-deindex-404.txt

# 4. Submit for deindexing
# - Google: Search Console → Removals
# - Bing: Edit and run remove-urls-indexnow.js
```

**Time**: 15 min setup + 5 min to run

---

### Path B: Manual (Simpler)

**Best for**: Quick one-time check, no API setup

```bash
# 1. Export from Google Search Console
# Go to Search Console → Pages → Export CSV

# 2. Process the export
cd disposalgrid-monorepo/site
node scripts/extract-search-console-csv.js your-export.csv
node scripts/filter-old-patterns.js

# 3. Check 404 status
cp old-urls-found.txt urls-to-check.txt
node scripts/check-404-urls.js

# 4. Review and deindex
cat 404-urls.txt
# Submit to Search Console manually
```

**Time**: 10 minutes

---

### Path C: Search Operators (Fastest)

**Best for**: Quick check without any scripts

```bash
# 1. Search Google for old patterns
site:disposalgrid.com/california
site:disposalgrid.com/texas
site:disposalgrid.com/florida

# 2. Manually collect URLs that match old patterns

# 3. Submit for removal in Search Console
# Use URL prefix for bulk removal:
# https://disposalgrid.com/california/
# https://disposalgrid.com/texas/
```

**Time**: 5 minutes

---

## 📋 Deindexing Methods

### Method 1: Google Search Console (Fastest for Google)

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Navigate to **Removals** → **Temporary Removals**
3. Click **"New Request"**
4. Use **URL prefix** for bulk removal:
   - `https://disposalgrid.com/california/` (removes all California URLs)
   - `https://disposalgrid.com/texas/` (removes all Texas URLs)
   - etc.
5. Submit

**Timeline**: Removed from search results within 24 hours

---

### Method 2: IndexNow API (Fastest for Bing)

1. Find your IndexNow key:
   ```bash
   ls public/*.txt
   ```

2. Edit the script:
   ```bash
   nano scripts/remove-urls-indexnow.js
   ```

3. Add your key and URLs from `404-urls.txt`

4. Run:
   ```bash
   node scripts/remove-urls-indexnow.js
   ```

**Timeline**: Notified immediately, deindexed within 24-48 hours

---

### Method 3: Bing Webmaster Tools

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Navigate to **URL Removal** → **Block URLs**
3. Enter URL prefix or individual URLs
4. Submit

**Timeline**: Removed within 24-48 hours

---

## 🎯 Recommended Action Plan

### Week 1: Discovery

- [ ] Choose your path (A, B, or C above)
- [ ] Run scripts to find old indexed URLs
- [ ] Create list of URLs to deindex
- [ ] Verify they return 404

### Week 2: Deindexing

- [ ] Submit removal requests in Google Search Console
- [ ] Submit removal requests in Bing Webmaster Tools
- [ ] Run IndexNow script for Bing/Yandex
- [ ] Verify URLs return proper 404 status codes

### Week 3-4: Monitoring

- [ ] Check Google Search Console for deindexing progress
- [ ] Monitor "Not found (404)" count
- [ ] Run site searches to verify pages are gone
- [ ] Check Bing index status

### Monthly: Maintenance

- [ ] Run `gsc-find-old-urls.js` to catch any remaining old URLs
- [ ] Submit any new findings for removal

---

## 📊 Expected Results

### Immediate (24-48 hours)
- URLs removed from Google search results (via Removal Tool)
- Bing notified via IndexNow

### Short-term (1-2 weeks)
- 410 (Gone) pages deindexed from Bing
- Temporary removals active in Google

### Long-term (2-4 weeks)
- 404 pages naturally deindexed from Google
- All old URLs removed from search results

---

## 🔍 Monitoring Progress

### Google Search Console

1. Go to **Pages** report
2. Look for **"Excluded"** → **"Not found (404)"**
3. Count should increase as Google discovers 404s
4. Then decrease as pages are deindexed

### Manual Check

Search Google:
```
site:disposalgrid.com/california
site:disposalgrid.com/texas
```

If no results appear, pages are deindexed.

### Bing Webmaster Tools

1. Go to **URL Inspection**
2. Check individual URLs
3. Should show "Not indexed"

---

## ⚠️ Important Notes

### DO:
- ✅ Return proper 404 status codes for deleted pages
- ✅ Remove old URLs from sitemap
- ✅ Use URL prefix for bulk removal in Search Console
- ✅ Monitor progress weekly
- ✅ Keep credentials.json secure (never commit to git)

### DON'T:
- ❌ Redirect 404s to homepage (creates "soft 404s")
- ❌ Block 404s in robots.txt (prevents deindexing)
- ❌ Return 200 status for deleted pages
- ❌ Commit credentials.json or token.json to git

---

## 🆘 Troubleshooting

### "No old URLs found"
- Good news! Your site is clean
- Or: Old URLs haven't been indexed yet
- Or: They've already been deindexed

### "Script errors"
- Check Node.js is installed: `node --version`
- Install dependencies: `npm install googleapis`
- Follow GSC_SETUP_GUIDE.md for API setup

### "OAuth errors"
- Verify credentials.json is in scripts/ directory
- Check API is enabled in Google Cloud Console
- Ensure you have access to the property in Search Console

### "Pages not deindexing"
- Verify they return 404/410 (not 301/302 redirects)
- Check robots.txt isn't blocking search engines
- Ensure sitemap doesn't include deleted URLs
- Be patient - natural deindexing takes 2-4 weeks

---

## 📚 Additional Resources

- **Setup Guide**: `scripts/GSC_SETUP_GUIDE.md`
- **Scripts Documentation**: `scripts/README.md`
- **Deindexing Strategies**: `DEINDEXING_GUIDE.md`
- **Finding Deleted Pages**: `FIND_DELETED_PAGES.md`

- [Google Search Console Help](https://support.google.com/webmasters/answer/9689846)
- [Bing URL Removal Tool](https://www.bing.com/webmasters/help/url-removal-tool-8d6f3f8f)
- [IndexNow Documentation](https://www.indexnow.org/)

---

## ✅ Next Steps

1. **Choose your path** (A, B, or C above)
2. **Run the scripts** to find old URLs
3. **Submit for deindexing** using the methods above
4. **Monitor progress** weekly
5. **Set up monthly checks** to catch any remaining old URLs

Good luck! 🚀
