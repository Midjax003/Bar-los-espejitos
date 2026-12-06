import { Website } from "@/pages/Website";
import { Carta } from "@/pages/Carta";

function App() {
  const isCarta = /\/carta(?:\/index\.html)?\/?$/.test(window.location.pathname);
  return isCarta ? <Carta /> : <Website />;
}

export default App;
