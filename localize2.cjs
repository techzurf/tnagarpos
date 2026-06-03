const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace literal dollar signs, making sure we don't mess up JS template variables
  content = content.replace(/\\\$/g, '₹'); // if there's any escaped
  content = content.replace(/\$/g, '₹');
  content = content.replace(/₹\{/g, '${'); // revert template literals
  
  // Format numbers to Indian locale. Looking for `.toFixed(2)` which often follows money
  // Usually it looks like: ₹${total.toFixed(2)} or ₹${subtotal.toFixed(2)}
  content = content.replace(/₹\$\{([a-zA-Z0-9_]+)\.toFixed\(2\)\}/g, "₹${$1.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}");
  content = content.replace(/₹\$\{([a-zA-Z0-9_\.\(\)\*\s]+)\.toFixed\(2\)\}/g, "₹${($1).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}");
  
  // Also look for hardcoded commas: ₹84,250.00 -> ₹84,250.00 (wait, Indian is 84,250, but 1,25,000 is Indian format for 1.25 Lakhs)
  content = content.replace(/₹125,000/g, '₹1,25,000');
  
  // Update taxes in POS
  content = content.replace(/GST \(8\%\)/g, 'CGST + SGST (18%)');
  content = content.replace(/tax = subtotal \* 0\.08/g, 'tax = subtotal * 0.18');
  
  // Update Indian specific texts
  if (filePath.endsWith('POSView.tsx')) {
    content = content.replace(/Search products by name, SKU\.\.\./g, 'Search by Name, SKU, Barcode, IMEI...');
    content = content.replace(/Walk-in Customer/g, 'Walk-in / Mobile No.');
    content = content.replace(/Add Customer/g, 'Add Mobile / Customer');
  }

  if (filePath.endsWith('DashboardView.tsx')) {
    content = content.replace(/₹84,250.00/g, '₹8,42,500.00'); // make it bigger and Indian formatted
    content = content.replace(/₹12,450.00/g, '₹1,24,500.00');
    // For recharts formatting ₹${value/1000}k -> ₹${value/1000}K
    content = content.replace(/₹\$\{value\/1000\}k/g, '₹${value/1000}K');
  }

  // Generic Terminology changes
  content = content.replace(/Tax/g, 'GST');
  content = content.replace(/GSTes/g, 'GST');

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
console.log('Fixed Indian locale format.');
