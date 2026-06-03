const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace relevant terminology for Indian context
  
  if (filePath.endsWith('AccountsView.tsx')) {
    content = content.replace(/Total Income/g, 'Total Revenue (inc. GST)');
    content = content.replace(/Total Expenses/g, 'Total Expenses'); // okay
  }

  if (filePath.endsWith('DashboardView.tsx')) {
    content = content.replace(/Total Revenue/g, 'Gross Revenue');
    content = content.replace(/Walk-in Customer/g, 'Retail Walk-in');
  }
  
  if (filePath.endsWith('POSView.tsx')) {
    content = content.replace(/<span className="font-medium text-slate-700">₹\{\(subtotal\)/g, '<span className="font-medium text-slate-700">₹{(subtotal)');
    content = content.replace(/CGST \+ SGST \(18\%\)/g, 'GST (18%)'); // Already did this in some ways, but let's just make sure.
    content = content.replace(/<span>GST \(18\%\)<\/span>/g, '<div className="flex flex-col"><span>Total GST (18%)</span><span className="text-[10px] text-slate-400">CGST 9% | SGST 9%</span></div>');
  }

  fs.writeFileSync(filePath, content, 'utf8');
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      replaceInFile(fullPath);
    }
  }
}

processDirectory(path.join(__dirname, 'src'));
console.log('GST and naming updated.');
