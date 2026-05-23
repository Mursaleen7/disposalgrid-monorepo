/**
 * Google Search Console - Find Old Indexed URLs
 * 
 * This script uses Google Search Console API to find old URL patterns
 * that should be deindexed (e.g., /state/region/material)
 * 
 * Setup:
 * 1. Enable Google Search Console API in Google Cloud Console
 * 2. Create OAuth 2.0 credentials
 * 3. Download credentials.json and place in this directory
 * 4. Run: npm install googleapis
 * 5. Run this script: node scripts/gsc-find-old-urls.js
 */

const fs = require('fs');
const { google } = require('googleapis');
const readline = require('readline');

// Configuration
const SITE_URL = 'sc-domain:disposalgrid.com'; // or 'https://www.disposalgrid.com/'
const CREDENTIALS_PATH = 'credentials.json';
const TOKEN_PATH = 'token.json';

// Old URL patterns to find
const OLD_PATTERNS = [
  /^https?:\/\/(www\.)?disposalgrid\.com\/[a-z-]+\/[a-z-]+\/[a-z-]+$/i,  // /state/region/material
  /^https?:\/\/(www\.)?disposalgrid\.com\/[a-z-]+\/[a-z-]+$/i,           // /state/region
];

// Scopes for Search Console API
const SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly'];

/**
 * Create OAuth2 client
 */
function authorize(credentials, callback) {
  const { client_secret, client_id, redirect_uris } = credentials.installed || credentials.web;
  const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

  // Check if we have a token
  if (fs.existsSync(TOKEN_PATH)) {
    const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
    oAuth2Client.setCredentials(token);
    callback(oAuth2Client);
  } else {
    getAccessToken(oAuth2Client, callback);
  }
}

/**
 * Get OAuth access token
 */
function getAccessToken(oAuth2Client, callback) {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
  });

  console.log('\n🔐 Authorize this app by visiting this URL:\n');
  console.log(authUrl);
  console.log('\n');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('Enter the code from that page here: ', (code) => {
    rl.close();
    oAuth2Client.getToken(code, (err, token) => {
      if (err) {
        console.error('❌ Error retrieving access token:', err);
        return;
      }
      oAuth2Client.setCredentials(token);
      fs.writeFileSync(TOKEN_PATH, JSON.stringify(token));
      console.log('✅ Token stored to', TOKEN_PATH);
      callback(oAuth2Client);
    });
  });
}

/**
 * Query Search Console for indexed pages
 */
async function getIndexedPages(auth) {
  const searchconsole = google.searchconsole({ version: 'v1', auth });

  try {
    console.log('\n📊 Fetching indexed pages from Google Search Console...\n');

    // Get list of sitemaps first
    const sitemaps = await searchconsole.sitemaps.list({
      siteUrl: SITE_URL,
    });

    console.log(`Found ${sitemaps.data.sitemap?.length || 0} sitemaps`);

    // Query for pages using Search Analytics API
    const response = await searchconsole.searchanalytics.query({
      siteUrl: SITE_URL,
      requestBody: {
        startDate: '2024-01-01', // Adjust date range as needed
        endDate: new Date().toISOString().split('T')[0],
        dimensions: ['page'],
        rowLimit: 25000, // Maximum allowed
      },
    });

    const pages = response.data.rows || [];
    console.log(`✅ Found ${pages.length} indexed pages\n`);

    return pages.map(row => row.keys[0]);
  } catch (error) {
    console.error('❌ Error fetching data from Search Console:', error.message);
    if (error.code === 403) {
      console.log('\n💡 Make sure:');
      console.log('   1. You have access to this property in Search Console');
      console.log('   2. The Search Console API is enabled in Google Cloud Console');
      console.log('   3. Your OAuth credentials have the correct permissions');
    }
    throw error;
  }
}

/**
 * Filter URLs matching old patterns
 */
function filterOldUrls(urls) {
  const oldUrls = [];
  const newUrls = [];

  for (const url of urls) {
    let isOldPattern = false;

    for (const pattern of OLD_PATTERNS) {
      if (pattern.test(url)) {
        isOldPattern = true;
        break;
      }
    }

    if (isOldPattern) {
      oldUrls.push(url);
    } else {
      newUrls.push(url);
    }
  }

  return { oldUrls, newUrls };
}

/**
 * Check if URLs return 404
 */
async function checkUrlStatus(url) {
  const https = require('https');
  const http = require('http');
  const { URL } = require('url');

  return new Promise((resolve) => {
    try {
      const parsedUrl = new URL(url);
      const protocol = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        method: 'HEAD',
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        headers: { 'User-Agent': 'Mozilla/5.0' },
        timeout: 10000,
      };

      const req = protocol.request(options, (res) => {
        // Follow redirects
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location) {
          const redirectUrl = res.headers.location.startsWith('http')
            ? res.headers.location
            : new URL(res.headers.location, url).href;
          
          checkUrlStatus(redirectUrl).then(resolve);
          return;
        }

        resolve({
          url,
          status: res.statusCode,
          is404: res.statusCode === 404 || res.statusCode === 410,
        });
      });

      req.on('error', () => resolve({ url, status: 'ERROR', is404: false }));
      req.on('timeout', () => {
        req.destroy();
        resolve({ url, status: 'TIMEOUT', is404: false });
      });

      req.end();
    } catch (error) {
      resolve({ url, status: 'INVALID', is404: false });
    }
  });
}

/**
 * Main function
 */
async function main() {
  console.log('🔍 Google Search Console - Find Old URLs to Deindex\n');

  // Check for credentials
  if (!fs.existsSync(CREDENTIALS_PATH)) {
    console.error(`❌ Error: ${CREDENTIALS_PATH} not found!\n`);
    console.log('Setup Instructions:');
    console.log('1. Go to https://console.cloud.google.com/');
    console.log('2. Create a new project or select existing one');
    console.log('3. Enable "Google Search Console API"');
    console.log('4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"');
    console.log('5. Choose "Desktop app" as application type');
    console.log('6. Download the JSON file and save as credentials.json');
    console.log('7. Place credentials.json in the scripts directory\n');
    return;
  }

  // Load credentials
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH));

  // Authorize and fetch data
  authorize(credentials, async (auth) => {
    try {
      // Get indexed pages
      const indexedUrls = await getIndexedPages(auth);

      // Filter old patterns
      const { oldUrls, newUrls } = filterOldUrls(indexedUrls);

      console.log('📊 Results:');
      console.log(`   Total indexed pages: ${indexedUrls.length}`);
      console.log(`   Old pattern URLs: ${oldUrls.length}`);
      console.log(`   New pattern URLs: ${newUrls.length}\n`);

      if (oldUrls.length === 0) {
        console.log('✅ No old URL patterns found! Your site is clean.\n');
        return;
      }

      // Save old URLs
      fs.writeFileSync('old-urls-found.txt', oldUrls.join('\n'));
      console.log(`💾 Old URLs saved to: old-urls-found.txt\n`);

      // Check status of old URLs
      console.log('🔄 Checking status of old URLs (this may take a while)...\n');
      
      const urls404 = [];
      const urlsLive = [];

      for (let i = 0; i < Math.min(oldUrls.length, 50); i++) {
        const url = oldUrls[i];
        process.stdout.write(`\r⏳ Checking ${i + 1}/${Math.min(oldUrls.length, 50)}...`);
        
        const result = await checkUrlStatus(url);
        
        if (result.is404) {
          urls404.push(url);
        } else {
          urlsLive.push(url);
        }

        await new Promise(resolve => setTimeout(resolve, 300));
      }

      console.log('\n\n📊 Status Check Results:');
      console.log(`   404/410 pages: ${urls404.length}`);
      console.log(`   Live pages: ${urlsLive.length}\n`);

      if (urls404.length > 0) {
        fs.writeFileSync('urls-to-deindex-404.txt', urls404.join('\n'));
        console.log(`💾 404 URLs saved to: urls-to-deindex-404.txt\n`);
      }

      // Generate report
      const report = {
        timestamp: new Date().toISOString(),
        totalIndexed: indexedUrls.length,
        oldPatternUrls: oldUrls.length,
        newPatternUrls: newUrls.length,
        checked404: urls404.length,
        checkedLive: urlsLive.length,
        oldUrls: oldUrls.slice(0, 100), // First 100 for report
      };

      fs.writeFileSync('gsc-report.json', JSON.stringify(report, null, 2));
      console.log('📄 Full report saved to: gsc-report.json\n');

      // Next steps
      console.log('📋 Next Steps:');
      console.log('   1. Review old-urls-found.txt');
      console.log('   2. Submit removal requests in Google Search Console:');
      console.log('      → Go to Removals → Temporary Removals');
      console.log('      → Click "New Request"');
      console.log('      → Enter URLs from urls-to-deindex-404.txt');
      console.log('   3. Use IndexNow API for faster deindexing:');
      console.log('      → Edit remove-urls-indexnow.js');
      console.log('      → Add URLs from urls-to-deindex-404.txt');
      console.log('      → Run: node scripts/remove-urls-indexnow.js\n');

    } catch (error) {
      console.error('❌ Error:', error.message);
    }
  });
}

// Run the script
main().catch(console.error);
