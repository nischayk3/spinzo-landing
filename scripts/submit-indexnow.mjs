import fs from 'fs';
import path from 'path';

const INDEXNOW_KEY = '4b6f72a1e389476b91c784e1b85f269a';
const HOST = 'spinzonow.com';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

// Read sitemap.xml locally from out/ or fall back to live production sitemap
const sitemapPath = path.join(process.cwd(), 'out', 'sitemap.xml');

async function getSitemapContent() {
  if (fs.existsSync(sitemapPath)) {
    console.log('Reading local out/sitemap.xml...');
    return fs.readFileSync(sitemapPath, 'utf8');
  }
  const liveUrl = `https://${HOST}/sitemap.xml`;
  console.log(`Local out/sitemap.xml not found — fetching live ${liveUrl}...`);
  const res = await fetch(liveUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${liveUrl}: ${res.status} ${res.statusText}`);
  }
  return res.text();
}

async function submitIndexNow() {
  const sitemapContent = await getSitemapContent();
  const urlMatches = sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g);
  const urlList = Array.from(urlMatches, m => m[1]);

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList,
  };

  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      console.log(`[${endpoint}] Response status: ${response.status} ${response.statusText}`);
      if (response.status === 200 || response.status === 202) {
        console.log(`✓ Successfully submitted ${urlList.length} URLs to ${endpoint}`);
      } else {
        const text = await response.text();
        console.warn(`Response: ${text}`);
      }
    } catch (err) {
      console.error(`Failed to submit to ${endpoint}:`, err.message);
    }
  }
}

submitIndexNow().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
