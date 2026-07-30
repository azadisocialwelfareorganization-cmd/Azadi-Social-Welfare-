const fs = require('fs');
const path = require('path');
const { createCanvas } = (() => {
  try { return require('canvas'); } catch (e) { return {}; }
})();

// Create SVG icons as standard fallbacks
const svg192 = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">
  <rect width="192" height="192" rx="40" fill="#022c22"/>
  <circle cx="96" cy="96" r="70" fill="#059669" stroke="#34d399" stroke-width="4"/>
  <circle cx="96" cy="96" r="50" fill="#022c22"/>
  <text x="96" y="88" font-family="sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle">AZADI</text>
  <text x="96" y="115" font-family="sans-serif" font-weight="700" font-size="16" fill="#34d399" text-anchor="middle">1988</text>
</svg>`;

const svg512 = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="100" fill="#022c22"/>
  <circle cx="256" cy="256" r="180" fill="#059669" stroke="#34d399" stroke-width="10"/>
  <circle cx="256" cy="256" r="130" fill="#022c22"/>
  <text x="256" y="235" font-family="sans-serif" font-weight="900" font-size="76" fill="#ffffff" text-anchor="middle">AZADI</text>
  <text x="256" y="305" font-family="sans-serif" font-weight="700" font-size="42" fill="#34d399" text-anchor="middle">1988</text>
  <text x="256" y="340" font-family="sans-serif" font-weight="600" font-size="20" fill="#a7f3d0" text-anchor="middle">SYLHET, BANGLADESH</text>
</svg>`;

const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'icon-192.svg'), svg192);
fs.writeFileSync(path.join(publicDir, 'icon-512.svg'), svg512);

// Function to generate raw PNG from pixels using pure Node zlib
const zlib = require('zlib');

function generatePNG(width, height, textStr) {
  // Simple solid green PNG with text indicator
  const channels = 4;
  const rawData = Buffer.alloc(height * (width * channels + 1));
  
  for (let y = 0; y < height; y++) {
    const rowOffset = y * (width * channels + 1);
    rawData[rowOffset] = 0; // Filter type 0 (None)
    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * channels;
      // Rounded corner check
      const cornerR = Math.floor(width * 0.15);
      const inCornerX = x < cornerR || x > width - cornerR;
      const inCornerY = y < cornerR || y > height - cornerR;
      
      let isDarkBg = true;
      if (inCornerX && inCornerY) {
        const cx = x < cornerR ? cornerR : width - cornerR;
        const cy = y < cornerR ? cornerR : height - cornerR;
        if ((x - cx) ** 2 + (y - cy) ** 2 > cornerR ** 2) {
          isDarkBg = false;
        }
      }

      if (!isDarkBg) {
        rawData[pxOffset] = 0;
        rawData[pxOffset + 1] = 0;
        rawData[pxOffset + 2] = 0;
        rawData[pxOffset + 3] = 0; // Transparent
      } else {
        // Inner circle emerald accent
        const distFromCenter = Math.sqrt((x - width / 2) ** 2 + (y - height / 2) ** 2);
        if (distFromCenter < width * 0.38 && distFromCenter > width * 0.35) {
          rawData[pxOffset] = 52;   // R
          rawData[pxOffset + 1] = 211; // G
          rawData[pxOffset + 2] = 153; // B
          rawData[pxOffset + 3] = 255;
        } else if (distFromCenter < width * 0.35 && distFromCenter > width * 0.28) {
          rawData[pxOffset] = 5;   // R
          rawData[pxOffset + 1] = 150; // G
          rawData[pxOffset + 2] = 105; // B
          rawData[pxOffset + 3] = 255;
        } else {
          rawData[pxOffset] = 2;   // R
          rawData[pxOffset + 1] = 44;  // G
          rawData[pxOffset + 2] = 34;  // B
          rawData[pxOffset + 3] = 255;
        }
      }
    }
  }

  const deflated = zlib.deflateSync(rawData);

  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      c ^= buf[i];
      for (let j = 0; j < 8; j++) {
        c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
      }
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const checksum = crc32(Buffer.concat([typeBuf, data]));
    crcBuf.writeUInt32BE(checksum, 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const header = Buffer.from([139, 80, 78, 71, 13, 10, 26, 10]); // PNG Magic Header
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth
  ihdr[9] = 6; // Color type: RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([header, ihdrChunk, idatChunk, iendChunk]);
}

fs.writeFileSync(path.join(publicDir, 'icon-192.png'), generatePNG(192, 192, 'AZADI'));
fs.writeFileSync(path.join(publicDir, 'icon-512.png'), generatePNG(512, 512, 'AZADI'));
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), generatePNG(64, 64, 'A'));

console.log('Successfully generated PWA icons in /public!');
