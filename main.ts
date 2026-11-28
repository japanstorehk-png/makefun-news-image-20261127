import { existsSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const sourcePath = fileURLToPath(new URL('./entry.png', import.meta.url));
const outputDir = (process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0) ? process.env.MAKEFUN_OUTPUT_DIR : '/output';

// Ensure the output directory exists
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

// Check if source file exists
if (!existsSync(sourcePath)) {
  throw new Error(`Source file not found: ${sourcePath}`);
}

// Copy the file
copyFileSync(sourcePath, join(outputDir, 'entry.png'));

// Verify the file size
const sourceSize = statSync(sourcePath).size;
const destSize = statSync(join(outputDir, 'entry.png')).size;
if (sourceSize !== destSize) {
  throw new Error(`File size mismatch: source size ${sourceSize}, destination size ${destSize}`);
}

console.log('File copied and verified successfully');