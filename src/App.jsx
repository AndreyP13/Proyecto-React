// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import IndexPage from "./pages/IndexPage.jsx";
import RegistroPage from "./pages/RegistroPage.jsx";
import PrincipalPage from "./pages/PrincipalPage.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<IndexPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route path="/principal" element={<PrincipalPage />} />
      </Routes>
    </Router>
  );
}
