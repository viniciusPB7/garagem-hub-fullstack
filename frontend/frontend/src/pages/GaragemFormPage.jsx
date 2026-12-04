import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { criarGaragem } from "../services/api";
import { ErrorBox } from "../components/FeedbackBox";

export default function GaragemFormPage() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [capacidade, setCapacidade] = useState(20);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await criarGaragem({
        nome: nome.trim(),
        cidade: cidade.trim(),
        capacidade: Number(capacidade),
      });
      navigate("/veiculos/novo");
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Não foi possível cadastrar a garagem.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Nova Garagem</h1>
          <p className="subtitle">Cadastre uma garagem para vincular veículos.</p>
        </div>
        <Link to="/" className="btn btn-outline">
          Voltar
        </Link>
      </div>

      <ErrorBox message={error} />

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Nome da Garagem *
            <input
              type="text"
              required
              placeholder="Ex.: Garagem Centro"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </label>

          <label>
            Cidade *
            <input
              type="text"
              required
              placeholder="Ex.: Lavras"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            />
          </label>

          <label className="full-width">
            Capacidade de vagas *
            <input
              type="number"
              required
              min="1"
              value={capacidade}
              onChange={(e) => setCapacidade(e.target.value)}
            />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Salvando..." : "Cadastrar garagem"}
          </button>
          <Link to="/" className="btn btn-outline">
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  );
}
