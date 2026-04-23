const fs = require('fs');
let code = fs.readFileSync('src/index.css', 'utf8');

// Add Instrument Serif
code = code.replace(
  "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&display=swap');",
  "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&display=swap');\n@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');"
);

// Add CSS variables
const variables = `
:root {
  --bg: #0a0a0a;
  --text: #f5f5f5;
  --muted: #888888;
  --stroke: #1f1f1f;
}
`;
code = code.replace('@import "tailwindcss";', '@import "tailwindcss";\n' + variables);

// Add to theme
code = code.replace(
  '--font-serif: "Cormorant Garamond", serif;',
  '--font-serif: "Cormorant Garamond", serif;\n  --font-display: "Instrument Serif", serif;'
);

fs.writeFileSync('src/index.css', code, 'utf8');
