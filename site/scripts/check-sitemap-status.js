/**
 * Check all URLs from your sitemap and categorize by HTTP status
 * This helps identify which pages should be indexed vs deindexed
 * 
 * Usage:
 * node scripts/check-sitemap-status.js
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const { URL } = require('url');

// Configuration
const SITEMAP_URL = 'https://www.disposalgrid.com/sitemap.xml';
const DELAY_MS = 300; // Delay between requests

/**
 * Fetch sitemap XML
 */
function fetchSitemap(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

/**
 * Parse sitemap XML and extract URLs
 */
function parseSitemap(xml) {
  const urlMatches = xml.match(/<loc>(.*?)<\/loc>/g);
  if (!urlMatches) return [];
  
  return urlMatches.map(match => 
    match.replace('<loc>', '').replace('</loc>', '').trim()
  );
}

/**
 * Check URL status with redirect following
 */
function checkUrlStatus(url, followRedirects = true, redirectCount = 0) {
  return new Promise((resolve) => {
    try {
      const parsedUrl = new URL(url);
      const protocol = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        method: 'HEAD',
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; DisposalGridChecker/1.0)',
        },
        timeout: 10000,
      };

      const req = protocol.request(options, (res) => {
        // Handle redirects
        if (followRedirects && (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307 || res.statusCode === 308)) {
          const location = res.headers.location;
          if (location && redirectCount < 5) {
            const redirectUrl = location.startsWith('http') ? location : new URL(location, url).href;
            checkUrlStatus(redirectUrl, true, redirectCount + 1).then(result => {
              resolve({
                url,
                originalStatus: res.statusCode,
                finalStatus: result.finalStatus,
                finalUrl: result.finalUrl,
                redirectChain: [url, ...(result.redirectChain || [])],
              });
            });
            return;
          }
        }

        resolve({
          url,
          originalStatus: res.statusCode,
          finalStatus: res.statusCode,
          finalUrl: url,
          redirectChain: [url],
        });
      });

      req.on('error', (error) => {
        resolve({
          url,
          originalStatus: 'ERROR',
          finalStatus: 'ERROR',
          finalUrl: url,
          error: error.message,
        });
      });

      req.on('timeout', () => {
        req.destroy();
        resolve({
          url,
          originalStatus: 'TIMEOUT',
          finalStatus: 'TIMEOUT',
          finalUrl: url,
          error: 'Request timeout',
        });
      });

      req.end();
    } catch (error) {
      resolve({
        url,
        originalStatus: 'INVALID',
        finalStatus: 'INVALID',
        finalUrl: url,
        error: error.message,
      });
    }
  });
}

/**
 * Delay execution
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Main function
 */
async function main() {
  console.log('🔍 Sitemap Status Checker\n');
  console.log(`📡 Fetching sitemap from: ${SITEMAP_URL}\n`);

  // Fetch and parse sitemap
  let xml;
  try {
    xml = await fetchSitemap(SITEMAP_URL);
  } catch (error) {
    console.error('❌ Error fetching sitemap:', error.message);
    process.exit(1);
  }

  const urls = parseSitemap(xml);
  
  if (urls.length === 0) {
    console.error('❌ No URLs found in sitemap!');
    process.exit(1);
  }

  console.log(`✅ Found ${urls.length} URLs in sitemap\n`);
  console.log('🔄 Checking status of each URL (this may take a while)...\n');

  // Check each URL
  const results = {
    ok: [],           // 200 - Should be indexed
    redirect: [],     // 301, 302, 307, 308 - Should be deindexed
    notFound: [],     // 404, 410 - Should be deindexed
    error: [],        // 5xx, timeout, etc - Need investigation
    other: [],        // Other status codes
  };

  let checked = 0;

  for (const url of urls) {
    checked++;
    process.stdout.write(`\r⏳ Checking ${checked}/${urls.length}...`);

    const result = await checkUrlStatus(url);

    // Categorize by final status
    if (result.finalStatus === 200) {
      results.ok.push(result);
      console.log(`\n✅ 200 OK: ${result.finalUrl}`);
    } else if ([301, 302, 307, 308].includes(result.finalStatus)) {
      results.redirect.push(result);
      console.log(`\n🔀 ${result.finalStatus} Redirect: ${result.url} → ${result.finalUrl}`);
    } else if ([404, 410].includes(result.finalStatus)) {
      results.notFound.push(result);
      console.log(`\n❌ ${result.finalStatus} Not Found: ${result.url}`);
    } else if (result.finalStatus >= 500 || result.finalStatus === 'ERROR' || result.finalStatus === 'TIMEOUT') {
      results.error.push(result);
      console.log(`\n⚠️  ${result.finalStatus} Error: ${result.url}`);
    } else {
      results.other.push(result);
      console.log(`\n❓ ${result.finalStatus}: ${result.url}`);
    }

    // Delay to avoid rate limiting
    if (checked < urls.length) {
      await delay(DELAY_MS);
    }
  }

  console.log('\n\n' + '='.repeat(60));
  console.log('📊 RESULTS SUMMARY');
  console.log('='.repeat(60) + '\n');

  console.log(`✅ 200 OK (Should be indexed): ${results.ok.length}`);
  console.log(`🔀 Redirects (Should be deindexed): ${results.redirect.length}`);
  console.log(`❌ 404/410 (Should be deindexed): ${results.notFound.length}`);
  console.log(`⚠️  Errors (Need investigation): ${results.error.length}`);
  console.log(`❓ Other status codes: ${results.other.length}`);
  console.log(`📋 Total checked: ${urls.length}\n`);

  // Save results to files
  console.log('💾 Saving results to files...\n');

  // URLs that should be indexed (200 OK)
  if (results.ok.length > 0) {
    const okUrls = results.ok.map(r => r.finalUrl);
    fs.writeFileSync('urls-to-index.txt', okUrls.join('\n'));
    console.log(`✅ URLs to INDEX (${results.ok.length}): urls-to-index.txt`);
  }

  // URLs that should be deindexed (redirects + 404s)
  const toDeindex = [
    ...results.redirect.map(r => r.url),
    ...results.notFound.map(r => r.url),
  ];
  
  if (toDeindex.length > 0) {
    fs.writeFileSync('urls-to-deindex.txt', toDeindex.join('\n'));
    console.log(`❌ URLs to DEINDEX (${toDeindex.length}): urls-to-deindex.txt`);
  }

  // Detailed report
  const report = {
    summary: {
      total: urls.length,
      ok: results.ok.length,
      redirect: results.redirect.length,
      notFound: results.notFound.length,
      error: results.error.length,
      other: results.other.length,
    },
    details: {
      ok: results.ok,
      redirect: results.redirect,
      notFound: results.notFound,
      error: results.error,
      other: results.other,
    },
  };

  fs.writeFileSync('sitemap-status-report.json', JSON.stringify(report, null, 2));
  console.log(`📄 Detailed report: sitemap-status-report.json\n`);

  // Print recommendations
  console.log('='.repeat(60));
  console.log('📋 RECOMMENDATIONS');
  console.log('='.repeat(60) + '\n');

  if (results.ok.length > 0) {
    console.log(`✅ ${results.ok.length} pages are working correctly (200 OK)`);
    console.log('   → These should remain indexed');
    console.log('   → Submit to Google/Bing via sitemap\n');
  }

  if (toDeindex.length > 0) {
    console.log(`❌ ${toDeindex.length} pages need to be deindexed:`);
    console.log(`   → ${results.redirect.length} redirects`);
    console.log(`   → ${results.notFound.length} 404/410 errors`);
    console.log('\n   Next steps:');
    console.log('   1. Remove these URLs from your sitemap');
    console.log('   2. Submit removal requests in Google Search Console');
    console.log('   3. Submit removal requests in Bing Webmaster Tools');
    console.log('   4. Use IndexNow API for faster deindexing\n');
  }

  if (results.error.length > 0) {
    console.log(`⚠️  ${results.error.length} pages have errors - investigate these:`);
    results.error.forEach(r => {
      console.log(`   → ${r.url} (${r.finalStatus})`);
    });
    console.log('');
  }

  console.log('✨ Done!\n');
}

// Run the script
main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
