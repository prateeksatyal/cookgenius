const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(/\\\`households/g, '\`households');
code = code.replace(/\\n/g, '\\n');
code = code.replace(/\\\`/g, '\`');
code = code.replace(/\\\$/g, '$');

fs.writeFileSync('src/App.tsx', code, 'utf8');
