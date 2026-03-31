import sharp from 'sharp';
import { writeFileSync } from 'fs';

// Target width for logo on label (in dots at 300dpi)
// Label is 1181 dots wide, logo should be ~40% width = ~472 dots
const TARGET_WIDTH = 472;

async function convertToZplGrf(inputPath, outputPath) {
  // Get original dimensions
  const metadata = await sharp(inputPath).metadata();
  const aspectRatio = metadata.height / metadata.width;
  const targetHeight = Math.round(TARGET_WIDTH * aspectRatio);

  // Resize and convert to raw grayscale
  const { data, info } = await sharp(inputPath)
    .resize(TARGET_WIDTH, targetHeight)
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;

  // ZPL requires width in bytes (8 pixels per byte)
  const bytesPerRow = Math.ceil(width / 8);
  const totalBytes = bytesPerRow * height;

  // Convert grayscale to monochrome bitmap (threshold 128)
  // In ZPL GRF: 1 = white (no print), 0 = black (print)
  // But hex representation: bit=1 means black dot
  let hex = '';
  for (let y = 0; y < height; y++) {
    for (let byteIdx = 0; byteIdx < bytesPerRow; byteIdx++) {
      let byte = 0;
      for (let bit = 0; bit < 8; bit++) {
        const x = byteIdx * 8 + bit;
        if (x < width) {
          const pixel = data[y * width + x];
          // pixel < 128 = dark = print (set bit to 1)
          if (pixel < 128) {
            byte |= (0x80 >> bit);
          }
        }
      }
      hex += byte.toString(16).padStart(2, '0').toUpperCase();
    }
  }

  const result = {
    width: bytesPerRow,
    height,
    totalBytes,
    hex,
    // ZPL command: ^GF = Graphic Field
    // Format: ^GFA,<total bytes>,<total bytes>,<bytes per row>,<hex data>
    zplCommand: `^GFA,${totalBytes},${totalBytes},${bytesPerRow},${hex}`,
  };

  writeFileSync(outputPath, JSON.stringify(result, null, 2));
  console.log(`Converted: ${width}x${height} -> ${bytesPerRow * 8}x${height} (${bytesPerRow} bytes/row)`);
  console.log(`Total bytes: ${totalBytes}`);
  console.log(`Output: ${outputPath}`);
}

convertToZplGrf('public/vivantis-logo.png', 'src/lib/logo-zpl.json');
