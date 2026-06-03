const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Blue accents
  content = content.replace(/bg-blue-50\b/g, 'bg-blue-500/10');
  content = content.replace(/bg-blue-100\b/g, 'bg-blue-500/20');
  content = content.replace(/text-blue-700\b/g, 'text-blue-400');
  content = content.replace(/text-blue-600\b/g, 'text-blue-400');
  
  // Emerald accents
  content = content.replace(/bg-emerald-50\b/g, 'bg-emerald-500/10');
  content = content.replace(/bg-emerald-100\b/g, 'bg-emerald-500/20');
  content = content.replace(/text-emerald-700\b/g, 'text-emerald-400');
  content = content.replace(/text-emerald-600\b/g, 'text-emerald-400');

  // Rose/Red accents
  content = content.replace(/bg-rose-50\b/g, 'bg-rose-500/10');
  content = content.replace(/bg-rose-100\b/g, 'bg-rose-500/20');
  content = content.replace(/text-rose-700\b/g, 'text-rose-400');
  content = content.replace(/text-rose-600\b/g, 'text-rose-400');

  // Amber accents
  content = content.replace(/bg-amber-50\b/g, 'bg-amber-500/10');
  content = content.replace(/bg-amber-100\b/g, 'bg-amber-500/20');
  content = content.replace(/text-amber-700\b/g, 'text-amber-400');
  content = content.replace(/text-amber-600\b/g, 'text-amber-400');

  // Sky accents
  content = content.replace(/bg-sky-50\b/g, 'bg-sky-500/10');
  content = content.replace(/bg-sky-100\b/g, 'bg-sky-500/20');
  content = content.replace(/text-sky-700\b/g, 'text-sky-400');
  content = content.replace(/text-sky-600\b/g, 'text-sky-400');

  fs.writeFileSync(filePath, content, 'utf8');
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      replaceInFile(fullPath);
    }
  }
}

processDirectory(path.join(__dirname, 'src'));
