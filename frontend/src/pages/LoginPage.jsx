import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario, registrarUsuario, setAuthSession } from "../services/api";
import { ErrorBox } from "../components/FeedbackBox";

export default function LoginPage() {
  const navigate = useNavigate();
  const [modo, setModo] = useState("login"); // "login" | "register"
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response =
        modo === "login"
          ? await loginUsuario({ email: email.trim(), senha })
          : await registrarUsuario({ nome: nome.trim(), email: email.trim(), senha });

      setAuthSession(response.data);
      navigate("/");
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(
        apiMsg ||
          (modo === "login"
            ? "Falha ao fazer login. Verifique e-mail e senha."
            : "Não foi possível registrar o usuário. Tente outro e-mail.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-wrapper">
      <div className="form-card auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={`tab-btn ${modo === "login" ? "active" : ""}`}
            onClick={() => {
              setModo("login");
              setError("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`tab-btn ${modo === "register" ? "active" : ""}`}
            onClick={() => {
              setModo("register");
              setError("");
            }}
          >
            Registrar
          </button>
        </div>

        <h1>{modo === "login" ? "Entrar no sistema" : "Criar conta"}</h1>
        <p className="subtitle">
          {modo === "login"
            ? "Autentique-se com JWT para acessar as rotas protegidas."
            : "Cadastre um usuário para gerar seu token JWT."}
        </p>

        <ErrorBox message={error} />

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {modo === "register" && (
              <label className="full-width">
                Nome completo *
                <input
                  type="text"
                  required
                  placeholder="Ex.: Vinicius Pereira Borges"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </label>
            )}

            <label className="full-width">
              E-mail *
              <input
                type="email"
                required
                placeholder="Ex.: aluno@unilavras.edu.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="full-width">
              Senha *
              <input
                type="password"
                required
                minLength="4"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary full-width" disabled={loading}>
              {loading ? "Aguarde..." : modo === "login" ? "Entrar" : "Registrar e entrar"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
