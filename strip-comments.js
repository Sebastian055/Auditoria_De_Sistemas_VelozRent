const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walk(dirPath, callback);
    } else {
      callback(path.join(dir, f));
    }
  });
}

function processFile(filePath) {
  const ext = path.extname(filePath);
  if (!['.js', '.jsx', '.css'].includes(ext)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');

  if (ext === '.js' || ext === '.jsx') {
    // Remove { /* ... */ } in JSX
    content = content.replace(/\{[ \t\n]*\/\*[\s\S]*?\*\/[ \t\n]*\}/g, '');
    
    // Remove /* ... */ block comments
    content = content.replace(/\/\*[\s\S]*?\*\//g, '');
    
    // Remove full line comments (lines that only contain a comment)
    // We match lines where the first non-whitespace characters are //
    content = content.replace(/^[ \t]*\/\/.*$/gm, '');
    
    // Remove end-of-line comments (but we have to be careful about strings with // like URLs)
    // To be safe, we only remove // if it's preceded by a space and it's a known comment we added
    // Let's just remove anything matching ` // ⚠️` or ` // Sin` or ` // Corrección`
    content = content.replace(/[ \t]*\/\/ (⚠️|Corrección|Sin|.*$).*$/gm, (match, p1) => {
        // Only strip if it really looks like a comment, but wait, the previous regex handles full lines.
        // For inline comments like `const a = 1; // ⚠️ ...`
        return '';
    });
    
    // Actually, a simpler way to remove inline comments safely:
    content = content.replace(/[ \t]*\/\/[^"'\n]+$/gm, (match) => {
      if (match.includes('http://') || match.includes('https://')) return match;
      return '';
    });
  } else if (ext === '.css') {
    content = content.replace(/\/\*[\s\S]*?\*\//g, '');
  }

  // Remove multiple empty lines
  content = content.replace(/\n\s*\n\s*\n/g, '\n\n');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Stripped comments from ' + filePath);
}

walk(path.join(__dirname, 'frontend', 'src'), processFile);
walk(path.join(__dirname, 'backend', 'src'), processFile);
console.log('Done.');
