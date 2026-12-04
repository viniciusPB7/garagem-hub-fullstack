import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletarVeiculo, getGaragens, getVeiculos } from "../services/api";
import { ErrorBox, LoadingBox } from "../components/FeedbackBox";

function formatCurrency(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function HomePage() {
  const [veiculos, setVeiculos] = useState([]);
  const [garagens, setGaragens] = useState([]);
  const [garagemFiltro, setGaragemFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function carregarDados() {
    setLoading(true);
    setError("");
    try {
      const [resVeiculos, resGaragens] = await Promise.all([getVeiculos(), getGaragens()]);
      setVeiculos(resVeiculos.data || []);
      setGaragens(resGaragens.data || []);
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Não foi possível carregar os veículos da API. Verifique se o backend está rodando.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function handleDelete(id, modelo) {
    const confirmar = window.confirm(`Deseja realmente excluir o veículo "${modelo}"?`);
    if (!confirmar) return;

    setDeletingId(id);
    setError("");
    try {
      await deletarVeiculo(id);
      setVeiculos((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Falha ao excluir o veículo.");
    } finally {
      setDeletingId(null);
    }
  }

  const filtrados = veiculos.filter((v) => {
    const bateGaragem = !garagemFiltro || String(v.garagem?.id) === String(garagemFiltro);
    const termo = busca.trim().toLowerCase();
    const bateBusca =
      !termo ||
      v.marca?.toLowerCase().includes(termo) ||
      v.modelo?.toLowerCase().includes(termo) ||
      v.placa?.toLowerCase().includes(termo);
    return bateGaragem && bateBusca;
  });

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Veículos cadastrados</h1>
          <p className="subtitle">Gerencie o estoque e o status dos veículos vinculados às garagens.</p>
        </div>
        <Link to="/veiculos/novo" className="btn btn-primary">
          + Cadastrar Veículo
        </Link>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por marca, modelo ou placa..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <select value={garagemFiltro} onChange={(e) => setGaragemFiltro(e.target.value)}>
          <option value="">Todas as garagens</option>
          {garagens.map((g) => (
            <option key={g.id} value={g.id}>
              {g.nome} ({g.cidade})
            </option>
          ))}
        </select>
      </div>

      <ErrorBox message={error} onRetry={carregarDados} />

      {loading ? (
        <LoadingBox text="Carregando veículos..." />
      ) : filtrados.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum veículo encontrado.</p>
          {garagens.length === 0 && (
            <p className="hint">
              Dica: cadastre uma <Link to="/garagens/nova">Garagem</Link> primeiro para vincular veículos.
            </p>
          )}
        </div>
      ) : (
        <div className="cards-grid">
          {filtrados.map((v) => (
            <article key={v.id} className="card">
              <div className="card-top">
                <span className={`badge badge-${(v.status || "DISPONIVEL").toLowerCase()}`}>
                  {v.status || "DISPONIVEL"}
                </span>
                <span className="placa">{v.placa}</span>
              </div>

              <h3>
                {v.marca} {v.modelo}
              </h3>
              <p className="meta">
                Ano: <strong>{v.ano}</strong> • Preço: <strong>{formatCurrency(v.preco)}</strong>
              </p>
              <p className="meta">
                Garagem: <strong>{v.garagem?.nome || "-"}</strong>
              </p>

              <div className="card-actions">
                <Link to={`/veiculos/${v.id}`} className="btn btn-sm btn-outline">
                  Detalhes
                </Link>
                <Link to={`/veiculos/${v.id}/editar`} className="btn btn-sm btn-secondary">
                  Editar
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  disabled={deletingId === v.id}
                  onClick={() => handleDelete(v.id, `${v.marca} ${v.modelo}`)}
                >
                  {deletingId === v.id ? "Excluindo..." : "Excluir"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
