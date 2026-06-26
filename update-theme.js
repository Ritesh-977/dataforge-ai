const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'app', 'globals.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Replace hex codes in root variables
css = css.replace(/--color-arctic: #F1F6F4;/g, '--color-arctic: #f5f5f5;');
css = css.replace(/--color-forsythia: #FFC801;/g, '--color-forsythia: #ff3366;');
css = css.replace(/--color-nocturnal: #114C5A;/g, '--color-nocturnal: #1a1a1a;');
css = css.replace(/--color-mint: #D9E8E2;/g, '--color-mint: #262626;');
css = css.replace(/--color-saffron: #FF9932;/g, '--color-saffron: #ff9933;');
css = css.replace(/--color-oceanic: #172836;/g, '--color-oceanic: #0a0a0a;');

css = css.replace(/--bg-primary: #172836;/g, '--bg-primary: #0a0a0a;');
css = css.replace(/--bg-secondary: #1e3448;/g, '--bg-secondary: #141414;');
css = css.replace(/--bg-card: #1a2f42;/g, '--bg-card: #141414;');
css = css.replace(/--bg-card-hover: #213a50;/g, '--bg-card-hover: #1c1c1c;');
css = css.replace(/--bg-glass: rgba\(23, 40, 54, 0.75\);/g, '--bg-glass: rgba(10, 10, 10, 0.75);');

css = css.replace(/--text-primary: #F1F6F4;/g, '--text-primary: #f5f5f5;');
css = css.replace(/--text-secondary: #a8c4b8;/g, '--text-secondary: #a3a3a3;');
css = css.replace(/--text-muted: #6b8f80;/g, '--text-muted: #737373;');

css = css.replace(/--accent-gold: #FFC801;/g, '--accent-gold: #ff3366;');
css = css.replace(/--accent-saffron: #FF9932;/g, '--accent-saffron: #ff9933;');
css = css.replace(/--accent-teal: #114C5A;/g, '--accent-teal: #525252;');
css = css.replace(/--accent-mint: #D9E8E2;/g, '--accent-mint: #262626;');

// Replace RGBA occurrences throughout the file
css = css.replace(/255, 200, 1/g, '255, 51, 102'); // Gold -> Crimson
css = css.replace(/255, 153, 50/g, '255, 153, 51'); // Saffron -> Molten
css = css.replace(/17, 76, 90/g, '82, 82, 82'); // Teal -> Gray
css = css.replace(/217, 232, 226/g, '255, 255, 255'); // Subtle mint borders -> White
css = css.replace(/23, 40, 54/g, '10, 10, 10'); // Oceanic dark -> Obsidian

fs.writeFileSync(cssPath, css, 'utf8');
console.log('CSS theme updated to Obsidian & Crimson!');
