const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// prepend import
if (!code.includes('import LoadingScreen')) {
  code = "import LoadingScreen from './components/LoadingScreen';\n" + code;
}

// rename App -> MainApp
code = code.replace("export default function App() {", "function MainApp() {");

// append AppWrapper
const wrapperCode = `
export default function AppWrapper() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <div style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}>
        <MainApp />
      </div>
    </div>
  );
}
`;

code += wrapperCode;

fs.writeFileSync('src/App.tsx', code, 'utf8');
