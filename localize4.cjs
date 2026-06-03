const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix template literals that were mistakenly replaced
  content = content.replace(/ ₹\{/g, ' ${');
  content = content.replace(/"₹\{/g, '"${');
  content = content.replace(/'₹\{/g, "'${");
  content = content.replace(/`₹\{/g, "`${");
  content = content.replace(/\(₹\{/g, "(${");
  
  // Also any stray `₹{` that should be `${` except when it's `>₹{` or `Pay ₹{`
  // Actually, those were already handled. Let's just fix the cases in AccountsView:
  content = content.replace(/className=\{`([^`]*?)₹\{/g, 'className={`$1${');
  
  // Specifically in AccountsView
  if (filePath.endsWith('AccountsView.tsx')) {
    content = content.replace(/toLocaleString\('en-US', \{ style: 'currency', currency: 'USD' \}\)/g, "toLocaleString('en-IN', { style: 'currency', currency: 'INR' })");
    content = content.replace(/DollarSign/g, 'FileText'); // Since we don't have RupeeSign in lucide-react standard commonly, we can use IndianRupee or just FileText. Actually lucide-react has 'IndianRupee'. Let's check if we can import it.
    content = content.replace(/<DollarSign/g, '<IndianRupee');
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
console.log('Fixed syntax and currencies');
