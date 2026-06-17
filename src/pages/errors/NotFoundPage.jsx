import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import "./ErrorPages.css";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-background">
        <span className="blob blob-one"></span>
        <span className="blob blob-two"></span>
      </div>

      <section className="not-found-content">
        <div className="not-found-info">
          <span className="not-found-label">Error 404</span>

          <h1>Ruta no encontrada</h1>

          <p>
            La página que intentas abrir no existe o fue movida dentro del
            sistema.
          </p>

          <div className="not-found-actions">
            <Button
              label="Volver al menú principal"
              icon="pi pi-home"
              onClick={() => navigate("/menu-principal")}
            />

            <Button
              label="Ir al login"
              icon="pi pi-sign-in"
              severity="secondary"
              outlined
              onClick={() => navigate("/login")}
            />
          </div>
        </div>

        <div className="not-found-visual">
          <img
            src="/images/not-found.png"
            alt="Página no encontrada"
            className="not-found-image"
          />
        </div>
      </section>
    </div>
  );
}

export default NotFoundPage;