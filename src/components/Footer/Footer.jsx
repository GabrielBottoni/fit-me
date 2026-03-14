import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-top bg-white mt-auto py-4">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center bg-primary rounded"
            style={{ width: 24, height: 24 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="white"
              viewBox="0 0 16 16"
            >
              <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2l-2.218-.887zm3.564 1.426L5.596 5l2.404.961 6.058-2.662-2.308-.862zM1 4.239V13a1 1 0 0 0 .686.957l6.5 2.25A1 1 0 0 0 9 16.5V7.5L1 4.24zM9 16.5l.814-.282L16 13.75V4.24L9 7.5v9z" />
            </svg>
          </div>
          <span className="fw-semibold text-dark">Fit-me</span>
        </div>

        <p className="text-secondary mb-0" style={{ fontSize: 13 }}>
          {currentYear} Fit-me. Todos os direitos reservados.
        </p>

        <div className="d-flex gap-3">
          <span className="text-secondary" style={{ fontSize: 13 }}>
            Feito com React + Supabase
          </span>
        </div>
      </div>
    </footer>
  );
}
