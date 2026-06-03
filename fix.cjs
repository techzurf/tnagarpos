const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/bg-white\/5\/(10|5|50)/g, 'bg-white/$1');
  content = content.replace(/bg-white\/10\/50/g, 'bg-white/10');
  content = content.replace(/border-white\/10\/50/g, 'border-white/10');
  content = content.replace(/border-white\/10\/60/g, 'border-white/10');
  content = content.replace(/\bbg-slate-100\b/g, 'bg-white/10');
  content = content.replace(/\bbg-slate-50\b/g, 'bg-transparent');
  content = content.replace(/\bbg-slate-900\b/g, 'bg-slate-800');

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
