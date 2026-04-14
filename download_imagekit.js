const fs = require('fs');
const path = require('path');
const https = require('https');

const rootDir = __dirname;
const srcDir = path.join(rootDir, 'src');
const staticImagesDir = path.join(rootDir, 'static', 'images');

if (!fs.existsSync(staticImagesDir)) {
  fs.mkdirSync(staticImagesDir, { recursive: true });
}

// Safely match imagekit.io URLs until the end of a string or CSS url() wrapper
const regex = /https?:\/\/ik\.imagekit\.io\/[^"'\s\)]+/g;

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Handle redirects if any
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to get '${url}' (${res.statusCode})`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('Scanning files for imagekit.io URLs...');
  
  const allFiles = [];
  function collectFiles(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        collectFiles(filePath);
      } else if (file.match(/\.(tsx?|jsx?|css|ts|js)$/)) {
        allFiles.push(filePath);
      }
    }
  }

  collectFiles(srcDir);
  const extraFiles = ['gatsby-ssr.tsx', 'gatsby-browser.tsx'].map(f => path.join(rootDir, f)).filter(fs.existsSync);
  allFiles.push(...extraFiles);

  const urlMap = new Map(); 
  const urlToFilename = new Map(); 

  for (const filePath of allFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    let match;
    while ((match = regex.exec(content)) !== null) {
      const fullUrl = match[0];
      if (!urlMap.has(fullUrl)) {
        let parsed;
        try {
          parsed = new URL(fullUrl);
        } catch (e) {
          continue;
        }
        
        // Extract a clean basename
        let basename = decodeURIComponent(path.basename(parsed.pathname));
        basename = basename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
        if (!basename.match(/\.[a-zA-Z0-9]+$/)) {
            basename += '.png'; 
        }
        
        let localFilename = basename;
        let counter = 1;
        // Avoid collisions
        while (Array.from(urlToFilename.values()).includes(localFilename)) {
          const parts = basename.split('.');
          const ext = parts.pop();
          localFilename = `${parts.join('.')}_${counter}.${ext}`;
          counter++;
        }
        
        urlToFilename.set(fullUrl, localFilename);
        urlMap.set(fullUrl, localFilename);
      }
    }
  }

  console.log(`Found ${urlMap.size} unique imagekit.io URLs.`);

  for (const [url, filename] of urlMap.entries()) {
    const dest = path.join(staticImagesDir, filename);
    if (!fs.existsSync(dest)) {
      console.log(`Downloading ${url} -> /images/${filename}`);
      try {
        await downloadImage(url, dest);
      } catch (err) {
        console.error(`Failed to download ${url}:`, err.message);
      }
    } else {
      console.log(`Already exists: /images/${filename}`);
    }
  }

  console.log('\nReplacing URLs in codebase...');
  for (const filePath of allFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    // Sort URLs by length descending to prevent partial replacements overlapping
    const sortedUrls = Array.from(urlMap.keys()).sort((a, b) => b.length - a.length);

    for (const url of sortedUrls) {
      const filename = urlMap.get(url);
      if (content.includes(url)) {
        content = content.split(url).join(`/images/${filename}`);
        changed = true;
      }
    }
    
    if (changed) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Modified ${path.relative(rootDir, filePath)}`);
    }
  }

  console.log('\nDone! All imagekit.io URLs have been fetched and updated.');
}

run().catch(console.error);
