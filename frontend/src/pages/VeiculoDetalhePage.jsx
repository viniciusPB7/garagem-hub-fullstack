import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getVeiculoById } from "../services/api";
import { ErrorBox, LoadingBox } from "../components/FeedbackBox";

export default function VeiculoDetalhePage() {
  const { id } = useParams();
  const [veiculo, setVeiculo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function carregarDetalhe() {
    setLoading(true);
    setError("");
    try {
      const res = await getVeiculoById(id);
      setVeiculo(res.data);
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Veículo não encontrado ou erro ao consultar a API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDetalhe();
  }, [id]);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Detalhes do Veículo</h1>
          <p className="subtitle">Informações completas e garagem vinculada.</p>
        </div>
        <div className="header-actions">
          {veiculo && (
            <Link to={`/veiculos/${veiculo.id}/editar`} className="btn btn-secondary">
              Editar
            </Link>
          )}
          <Link to="/" className="btn btn-outline">
            Voltar
          </Link>
        </div>
      </div>

      <ErrorBox message={error} onRetry={carregarDetalhe} />

      {loading ? (
        <LoadingBox text="Carregando detalhes..." />
      ) : (
        veiculo && (
          <div className="detail-card">
            <h2>
              {veiculo.marca} {veiculo.modelo}
            </h2>
            <dl className="detail-list">
              <div>
                <dt>ID</dt>
                <dd>{veiculo.id}</dd>
              </div>
              <div>
                <dt>Placa</dt>
                <dd>{veiculo.placa}</dd>
              </div>
              <div>
                <dt>Ano</dt>
                <dd>{veiculo.ano}</dd>
              </div>
              <div>
                <dt>Preço</dt>
                <dd>
                  {Number(veiculo.preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{veiculo.status}</dd>
              </div>
              <div>
                <dt>Garagem</dt>
                <dd>
                  {veiculo.garagem
                    ? `${veiculo.garagem.nome} (${veiculo.garagem.cidade})`
                    : "Não informada"}
                </dd>
              </div>
            </dl>
          </div>
        )
      )}
    </section>
  );
}
