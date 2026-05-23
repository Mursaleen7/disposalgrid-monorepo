/**
 * Check a list of URLs to see which ones return 404
 * This helps identify pages that need to be deindexed
 * 
 * Usage:
 * 1. Create a file called 'urls-to-check.txt' with one URL per line
 * 2. Run: node scripts/check-404-urls.js
 * 3. Results will be saved to '404-urls.txt' and 'live-urls.txt'
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const { URL } = require('url');

// Configuration
const INPUT_FILE = 'urls-to-check.txt';
const OUTPUT_404_FILE = '404-urls.txt';
const OUTPUT_LIVE_FILE = 'live-urls.txt';
const DELAY_MS = 500; // Delay between requests to avoid rate limiting

/**
 * Check if a URL returns 404
 */
function checkUrl(url) {
  return new Promise((resolve) => {
    try {
      const parsedUrl = new URL(url);
      const protocol = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        method: 'HEAD',
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; URLChecker/1.0)',
        },
        timeout: 10000,
      };

      const req = protocol.request(options, (res) => {
        resolve({
          url,
          status: res.statusCode,
          is404: res.statusCode === 404 || res.statusCode === 410,
        });
      });

      req.on('error', (error) => {
        console.error(`Error checking ${url}:`, error.message);
        resolve({
          url,
          status: 'ERROR',
          is404: false,
          error: error.message,
        });
      });

      req.on('timeout', () => {
        req.destroy();
        resolve({
          url,
          status: 'TIMEOUT',
          is404: false,
          error: 'Request timeout',
        });
      });

      req.end();
    } catch (error) {
      resolve({
        url,
        status: 'INVALID',
        is404: false,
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
  console.log('🔍 URL 404 Checker\n');

  // Read input file
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ Error: ${INPUT_FILE} not found!`);
    console.log(`\nCreate a file called '${INPUT_FILE}' with one URL per line.`);
    console.log('Example:');
    console.log('  https://disposalgrid.com/california/los-angeles/batteries');
    console.log('  https://disposalgrid.com/texas/houston/electronics');
    process.exit(1);
  }

  const urls = fs
    .readFileSync(INPUT_FILE, 'utf-8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  if (urls.length === 0) {
    console.error('❌ No URLs found in input file!');
    process.exit(1);
  }

  console.log(`📋 Found ${urls.length} URLs to check\n`);

  const results404 = [];
  const resultsLive = [];
  let checked = 0;

  // Check each URL
  for (const url of urls) {
    checked++;
    process.stdout.write(`\r⏳ Checking ${checked}/${urls.length}...`);

    const result = await checkUrl(url);

    if (result.is404) {
      results404.push(url);
      console.log(`\n❌ 404: ${url} (Status: ${result.status})`);
    } else if (result.status === 'ERROR' || result.status === 'TIMEOUT') {
      console.log(`\n⚠️  ${result.status}: ${url} - ${result.error}`);
    } else {
      resultsLive.push(url);
      console.log(`\n✅ Live: ${url} (Status: ${result.status})`);
    }

    // Delay to avoid rate limiting
    if (checked < urls.length) {
      await delay(DELAY_MS);
    }
  }

  console.log('\n\n📊 Results Summary:');
  console.log(`   Total checked: ${urls.length}`);
  console.log(`   404/410 pages: ${results404.length}`);
  console.log(`   Live pages: ${resultsLive.length}`);

  // Save results
  if (results404.length > 0) {
    fs.writeFileSync(OUTPUT_404_FILE, results404.join('\n'));
    console.log(`\n✅ 404 URLs saved to: ${OUTPUT_404_FILE}`);
    console.log('   Use these URLs with remove-urls-indexnow.js to deindex them');
  }

  if (resultsLive.length > 0) {
    fs.writeFileSync(OUTPUT_LIVE_FILE, resultsLive.join('\n'));
    console.log(`✅ Live URLs saved to: ${OUTPUT_LIVE_FILE}`);
  }

  console.log('\n✨ Done!\n');
}

// Run the script
main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
