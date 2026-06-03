const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix height calculation due to new Topbar layout
  content = content.replace(/h-\[calc\(100vh-64px\)\]/g, 'h-[calc(100vh-100px)]');
  content = content.replace(/h-\[calc\(100vh-88px\)\]/g, 'h-[calc(100vh-100px)]');

  // Enhance POS layout spacing slightly
  if (filePath.endsWith('POSView.tsx')) {
    content = content.replace(/className=\"flex h-\[calc\(100vh-100px\)\] overflow-hidden bg-slate-50\/50\"/, 'className="flex h-[calc(100vh-100px)] overflow-hidden"');
    content = content.replace(/className=\"w-\[400px\] bg-white\/80 border-l border-slate-200 /, 'className="w-[420px] bg-white border-l border-slate-200/60 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.05)] rounded-2xl md:mr-1 lg:mr-2 ');
    // Add glass to POS product section background to fit the mesh-bg
    content = content.replace(/className=\"bg-white\/80 rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all group cursor-pointer flex flex-col\"/g, 'className="bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 group cursor-pointer flex flex-col"');
  }

  // Generic view cleanups: change standard p-8 container structure to be responsive and cleaner
  content = content.replace(/className=\"p-8 max-w-7xl mx-auto flex flex-col h-\[calc\(100vh-100px\)\] overflow-hidden\"/g, 'className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden"');
  content = content.replace(/className=\"p-8 mx-auto max-w-7xl\"/g, 'className="p-4 md:p-6 lg:p-8 mx-auto max-w-[1600px]"');
  content = content.replace(/className=\"p-8 max-w-7xl mx-auto\"/g, 'className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto"');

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
console.log('Fixed UX layout margins');
