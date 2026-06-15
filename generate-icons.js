import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const masterIconPath = 'C:\\Users\\tandu\\.gemini\\antigravity-ide\\brain\\ce6b346a-7be5-481e-b3da-43222e9ea0e5\\obsero_app_icon_1781496807217.png';
const outputDir = './public/icons';

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function generateIcons() {
  try {
    // Create output directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
      console.log(`Created directory: ${outputDir}`);
    }

    console.log(`Starting resizing from master icon: ${masterIconPath}`);
    for (const size of sizes) {
      const outputPath = path.join(outputDir, `icon-${size}x` + size + '.png');
      await sharp(masterIconPath)
        .resize(size, size)
        .toFile(outputPath);
      console.log(`Generated icon: ${outputPath} (${size}x${size})`);
    }
    console.log('Icon generation completed successfully!');
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();
