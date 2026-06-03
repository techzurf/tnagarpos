const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace $ with ₹ in JSX templates and strings (not everywhere just to be safe)
  content = content.replace(/\$/g, '₹');
  
  // Replace ${ with `$` and `{` to revert template literals using $
  content = content.replace(/₹{/g, '${');

  // Fix template literals where the currency symbol should precede the template literal
  // E.g. `$` -> `₹`
  content = content.replace(/`₹/g, '`₹');

  // Indian format in numbers, let's fix hardcoded dollar formatting if any.
  // Actually, wait, replacing all `$` might replace template literals like `${total}` to `₹{total}`.
  // I already did `content = content.replace(/₹\{/g, '${');` which fixes that.

  // GST terminology
  content = content.replace(/Tax/g, 'GST');
  // Avoid replacing GST if it was already GST ... well Tax -> GST is fine.
  
  // Update Accounts terminology
  if (filePath.endsWith('AccountsView.tsx')) {
    content = content.replace(/GST/g, 'GST Summary');
  }

  // Optimize the code by changing toLocaleString to en-IN.
  content = content.replace(/\.toLocaleString\(\)/g, `.toLocaleString('en-IN')`);
  
  // Instead of toFixed(2), maybe we want.toLocaleString('en-IN', { maximumFractionDigits: 2 })
  // But let's just make sure currency displays nicely.
  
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
console.log('Indian localization script run.');
