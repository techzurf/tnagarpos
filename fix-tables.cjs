const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix table containers / cards
  content = content.replace(/className="glass rounded-xl border border-slate-200 /g, 'className="glass rounded-2xl ');
  content = content.replace(/className="bg-white\/80 border border-slate-200 /g, 'className="bg-white border border-slate-200/60 shadow-sm ');
  
  // Hover rows 
  content = content.replace(/hover:bg-white\/50 transition-colors/g, 'hover:bg-blue-50/50 transition-all duration-200');
  
  // Table head
  content = content.replace(/bg-white\/80 sticky top-0/g, 'bg-slate-50/80 sticky top-0 shadow-sm');
  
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

processDirectory(path.join(__dirname, 'src/views'));
console.log('Tables and cards fixed');
