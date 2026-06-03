const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace $ with ₹ ONLY if it's NOT followed by a { that is inside a backtick string
  // It's easier to just replace all `$` with `₹`, and then fix the JS template literals by looking for backticks... 
  // Actually, wait, replacing `$ ` or `$ {`?
  // Let's replace `$ {` with `₹ {` - actually it's `${total}` vs `₹ {total}`. 

  // In JSX: >${total}</span> -> >₹{total}</span>
  // In JS: `${total}` -> `${total}`
  
  // Let's manually replace the known patterns.
  content = content.replace(/>\$(?=\{)/g, '>₹'); // >${
  content = content.replace(/(\s)\$(?=\{)/g, '$1₹'); // " ${"
  content = content.replace(/'\$'/g, "'₹'"); // '$'
  content = content.replace(/"\$"/g, '"₹"'); // "$"
  content = content.replace(/"\$(?=[0-9])/g, '"₹'); // "$100
  content = content.replace(/>\$([0-9]+)/g, '>₹$1'); // >$100
  content = content.replace(/'\$([0-9]+)/g, "'₹$1"); // '$100
  content = content.replace(/Pay \$(?=\{)/g, 'Pay ₹'); // Pay ${
  content = content.replace(/ \$(?=\{)/g, ' ₹'); // " $"
  content = content.replace(/\$([0-9]+)\b/g, '₹$1'); // $120
  
  // Custom number format for POS total, subtotal, tax
  content = content.replace(/>₹\{([a-zA-Z0-9_\.\(\)\*\s]+)\.toFixed\(2\)\}/g, ">₹{($1).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}");
  content = content.replace(/Pay ₹\{([a-zA-Z0-9_\.\(\)\*\s]+)\.toFixed\(2\)\}/g, "Pay ₹{($1).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}");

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
console.log('Fixed Dollar signs safely.');
