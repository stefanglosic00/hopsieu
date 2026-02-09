const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const images = [
    { src: 'hero1.jpg', width: 1600, folder: 'optimized/hero' },
    { src: 'hero2.jpg', width: 1600, folder: 'optimized/hero' },
    { src: 'povesteanoastra.webp', width: 900, folder: 'optimized' },
    { src: 'arta.webp', width: 640, folder: 'optimized' },
    { src: 'logica.webp', width: 640, folder: 'optimized' },
    { src: 'english.webp', width: 640, folder: 'optimized' },
    { src: 'the-girl-writes-with-a-pen-with-her-left-hand-in-a-2026-01-08-01-23-44-utc.webp', width: 900, folder: 'optimized/gallery' },
    { src: 'top-view-man-with-his-kids-students-in-holding-ha-2026-01-08-23-30-20-utc.webp', width: 900, folder: 'optimized/gallery' },
    { src: 'a-wide-view-of-smiling-children-having-lunch-at-th-2026-01-11-08-38-16-utc.webp', width: 900, folder: 'optimized/gallery' },
    { src: 'cute-kids-holding-paintbrushes-colorful-gouache-ja-2026-01-06-00-27-14-utc.webp', width: 900, folder: 'optimized/gallery' },
    { src: 'cute-little-children-making-beautiful-christmas-gr-2026-01-08-20-21-30-utc.webp', width: 900, folder: 'optimized/gallery' },
    { src: 'little-kids-working-on-project-during-creative-art-2026-01-05-06-33-56-utc.webp', width: 900, folder: 'optimized/gallery' },
];

async function optimizeImages() {
    // Create output directories
    const baseDir = 'optimized';
    const heroDir = path.join(baseDir, 'hero');
    const galleryDir = path.join(baseDir, 'gallery');
    
    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });
    if (!fs.existsSync(heroDir)) fs.mkdirSync(heroDir, { recursive: true });
    if (!fs.existsSync(galleryDir)) fs.mkdirSync(galleryDir, { recursive: true });

    console.log('Optimizing images...\n');

    for (const img of images) {
        const inputPath = img.src;
        const outputPath = path.join(img.folder, img.src.replace(/\.[^/.]+$/, '.webp'));
        
        try {
            await sharp(inputPath)
                .resize({ width: img.width, withoutEnlargement: true })
                .webp({ quality: 80 })
                .toFile(outputPath);
            
            const stats = fs.statSync(inputPath);
            const outputStats = fs.statSync(outputPath);
            const savings = ((stats.size - outputStats.size) / stats.size * 100).toFixed(1);
            
            console.log(`✓ ${img.src} → ${outputPath}`);
            console.log(`  ${(stats.size / 1024).toFixed(1)}KB → ${(outputStats.size / 1024).toFixed(1)}KB (${savings}% smaller)\n`);
        } catch (err) {
            console.error(`✗ Error processing ${img.src}:`, err.message);
        }
    }

    console.log('\nDone! Image optimization complete.');
}

optimizeImages();
