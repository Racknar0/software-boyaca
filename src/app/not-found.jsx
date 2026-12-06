import './not-found.scss';

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="not-found_code">404</p>
        <h1>Página no encontrada</h1>
        <p>La página que buscas no existe o ha cambiado de dirección.</p>
        <a href="/">Volver al inicio <span aria-hidden="true">↗</span></a>
      </div>
    </main>
  );
}
