import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import VeiculoFormPage from "./pages/VeiculoFormPage";
import VeiculoDetalhePage from "./pages/VeiculoDetalhePage";
import GaragemFormPage from "./pages/GaragemFormPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/veiculos/novo" element={<VeiculoFormPage />} />
          <Route path="/veiculos/:id" element={<VeiculoDetalhePage />} />
          <Route path="/veiculos/:id/editar" element={<VeiculoFormPage />} />
          <Route path="/garagens/nova" element={<GaragemFormPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
