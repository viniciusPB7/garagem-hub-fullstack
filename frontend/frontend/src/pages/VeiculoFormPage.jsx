import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { atualizarVeiculo, criarVeiculo, getGaragens, getVeiculoById } from "../services/api";
import { ErrorBox, LoadingBox } from "../components/FeedbackBox";

const INITIAL_FORM = {
  marca: "",
  modelo: "",
  ano: new Date().getFullYear(),
  placa: "",
  preco: "",
  status: "DISPONIVEL",
  garagemId: "",
};

export default function VeiculoFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [garagens, setGaragens] = useState([]);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function init() {
      setLoadingInitial(true);
      setError("");
      try {
        const resGaragens = await getGaragens();
        const listaGaragens = resGaragens.data || [];
        setGaragens(listaGaragens);

        if (isEdit) {
          const resVeiculo = await getVeiculoById(id);
          const v = resVeiculo.data;
          setForm({
            marca: v.marca || "",
            modelo: v.modelo || "",
            ano: v.ano || new Date().getFullYear(),
            placa: v.placa || "",
            preco: v.preco ?? "",
            status: v.status || "DISPONIVEL",
            garagemId: v.garagem?.id ? String(v.garagem.id) : "",
          });
        } else if (listaGaragens.length > 0) {
          setForm((prev) => ({ ...prev, garagemId: String(listaGaragens[0].id) }));
        }
      } catch (err) {
        const apiMsg = err.response?.data?.message || err.response?.data?.error;
        setError(apiMsg || "Erro ao carregar dados do formulário.");
      } finally {
        setLoadingInitial(false);
      }
    }
    init();
  }, [id, isEdit]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.garagemId) {
      setError("Selecione uma garagem antes de salvar.");
      return;
    }

    setSubmitting(true);
    setError("");
    const payload = {
      marca: form.marca.trim(),
      modelo: form.modelo.trim(),
      ano: Number(form.ano),
      placa: form.placa.trim().toUpperCase(),
      preco: Number(form.preco),
      status: form.status,
      garagemId: Number(form.garagemId),
    };

    try {
      if (isEdit) {
        await atualizarVeiculo(id, payload);
      } else {
        await criarVeiculo(payload);
      }
      navigate("/");
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Não foi possível salvar o veículo. Verifique os campos e a API.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>{isEdit ? "Editar Veículo" : "Cadastrar Veículo"}</h1>
          <p className="subtitle">
            {isEdit ? "Atualize os dados do veículo selecionado." : "Preencha os dados e vincule a uma garagem."}
          </p>
        </div>
        <Link to="/" className="btn btn-outline">
          Voltar
        </Link>
      </div>

      <ErrorBox message={error} />

      {loadingInitial ? (
        <LoadingBox text="Carregando formulário..." />
      ) : garagens.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma garagem cadastrada ainda.</p>
          <Link to="/garagens/nova" className="btn btn-primary">
            Cadastrar primeira garagem
          </Link>
        </div>
      ) : (
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Marca *
              <input
                type="text"
                name="marca"
                required
                placeholder="Ex.: Honda"
                value={form.marca}
                onChange={handleChange}
              />
            </label>

            <label>
              Modelo *
              <input
                type="text"
                name="modelo"
                required
                placeholder="Ex.: Civic Touring"
                value={form.modelo}
                onChange={handleChange}
              />
            </label>

            <label>
              Ano *
              <input
                type="number"
                name="ano"
                required
                min="1900"
                max="2030"
                value={form.ano}
                onChange={handleChange}
              />
            </label>

            <label>
              Placa *
              <input
                type="text"
                name="placa"
                required
                placeholder="Ex.: ABC1D23"
                value={form.placa}
                onChange={handleChange}
              />
            </label>

            <label>
              Preço (R$) *
              <input
                type="number"
                name="preco"
                required
                step="0.01"
                min="0"
                placeholder="Ex.: 128000"
                value={form.preco}
                onChange={handleChange}
              />
            </label>

            <label>
              Status *
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="DISPONIVEL">DISPONIVEL</option>
                <option value="EM_REVISAO">EM_REVISAO</option>
                <option value="VENDIDO">VENDIDO</option>
              </select>
            </label>

            <label className="full-width">
              Garagem *
              <select name="garagemId" required value={form.garagemId} onChange={handleChange}>
                <option value="">Selecione uma garagem</option>
                {garagens.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nome} — {g.cidade} (Cap.: {g.capacidade})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Salvando..." : isEdit ? "Salvar alterações" : "Cadastrar veículo"}
            </button>
            <Link to="/" className="btn btn-outline">
              Cancelar
            </Link>
          </div>
        </form>
      )}
    </section>
  );
}
