import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function generateScreenshot(url, filename) {
  try {
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    
    const outputPath = path.join(__dirname, '../../..', 'frontend/public/images', filename);
    await page.screenshot({ path: outputPath, type: 'png' });
    
    await browser.close();
    console.log(`✓ Screenshot generated: ${filename}`);
    return true;
  } catch (error) {
    console.error(`✗ Error generating screenshot for ${url}:`, error.message);
    return false;
  }
}

export async function generateAllScreenshots() {
  const screenshots = [
    {
      url: 'https://jorgerzp.github.io/Practica_DAW_T2/index.html',
      filename: 'bodega-gonzalez-preview.png'
    },
    {
      url: 'https://my-br-ain.vercel.app',
      filename: 'mybrain-preview.png'
    },
    {
      url: 'https://jorgerzp.github.io/Cafeteria/',
      filename: 'cafeteria-preview.png'
    }
  ];

  console.log('🔄 Generating project screenshots...');
  for (const screenshot of screenshots) {
    await generateScreenshot(screenshot.url, screenshot.filename);
  }
  console.log('✓ All screenshots generated!');
}
