const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Background and borders
  content = content.replace(/bg-white\b/g, 'bg-white/5');
  content = content.replace(/bg-slate-50\b/g, 'bg-transparent');
  content = content.replace(/bg-slate-100\b/g, 'bg-white/10');
  content = content.replace(/bg-slate-900\b/g, 'bg-slate-800');
  
  // Specific border colors
  content = content.replace(/border-slate-200/g, 'border-white/10');
  content = content.replace(/border-slate-100/g, 'border-white/5');
  content = content.replace(/border-slate-800/g, 'border-white/10');
  
  // Text colors
  content = content.replace(/text-slate-800/g, 'text-slate-100');
  content = content.replace(/text-slate-900/g, 'text-white');
  content = content.replace(/text-slate-700/g, 'text-slate-200');
  content = content.replace(/text-slate-600/g, 'text-slate-300');
  content = content.replace(/text-slate-500/g, 'text-slate-400');
  content = content.replace(/text-slate-400/g, 'text-slate-500');

  // Divides
  content = content.replace(/divide-slate-100/g, 'divide-white/5');

  // Input styling
  content = content.replace(/bg-slate-100\/50/g, 'bg-white/5');
  content = content.replace(/bg-white\/50/g, 'bg-transparent');
  content = content.replace(/bg-slate-50\/50/g, 'bg-white/5');
  content = content.replace(/border-white\/50/g, 'border-white/10');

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
console.log('Theme replacements completed.');
