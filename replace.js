const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.css') || fullPath.endsWith('.json')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      const original = content;
      
      // Replace variations
      content = content.replace(/AquaPure/g, 'NexaPure');
      content = content.replace(/aquapure/g, 'nexapure');
      content = content.replace(/AQUAPURE/g, 'NEXAPURE');
      
      // Replace specific split spans for Logos
      content = content.replace(/AQUA<span/g, 'NEXA<span');
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated: ' + fullPath);
      }
    }
  }
}

console.log("Starting replacement...");
replaceInDir(path.join(__dirname, 'src'));
console.log("Replacement complete.");
