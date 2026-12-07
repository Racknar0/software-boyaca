import "./not-found.scss";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="not-found_code">404</p>
        <h1>Página no encontrada</h1>
        <p>La página que buscas no existe o ha cambiado de dirección.</p>
        <a className="sb-button sb-button--primary" href="/">
          Volver a Software Boyacá <span aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  );
}
