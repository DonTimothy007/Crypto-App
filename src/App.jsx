import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CoinDetail from "./pages/CoinDetail";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1>CryptoTracker</h1>
          <p>Real-time cryptocurrency prices</p>
        </div>
      </div>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coin/:id" element={<CoinDetail />} />
        <Route path="*" element={<div className="not-found">Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;