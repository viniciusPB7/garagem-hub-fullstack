import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import VeiculoFormPage from "./pages/VeiculoFormPage";
import VeiculoDetalhePage from "./pages/VeiculoDetalhePage";
import GaragemFormPage from "./pages/GaragemFormPage";
import LoginPage from "./pages/LoginPage";
import { getToken } from "./services/api";

function RotaProtegida({ children }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container main-content">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <RotaProtegida>
                <HomePage />
              </RotaProtegida>
            }
          />
          <Route
            path="/veiculos/novo"
            element={
              <RotaProtegida>
                <VeiculoFormPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/veiculos/:id"
            element={
              <RotaProtegida>
                <VeiculoDetalhePage />
              </RotaProtegida>
            }
          />
          <Route
            path="/veiculos/:id/editar"
            element={
              <RotaProtegida>
                <VeiculoFormPage />
              </RotaProtegida>
            }
          />
          <Route
            path="/garagens/nova"
            element={
              <RotaProtegida>
                <GaragemFormPage />
              </RotaProtegida>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
