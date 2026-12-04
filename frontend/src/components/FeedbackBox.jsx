export function LoadingBox({ text = "Carregando dados..." }) {
  return (
    <div className="feedback loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="feedback error" role="alert">
      <div>
        <strong>Erro:</strong> {message}
      </div>
      {onRetry && (
        <button type="button" className="btn btn-sm btn-outline" onClick={onRetry}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}
