import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import "./ErrorPages.css";

function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="error-page">
      <div className="error-card">
        <h1>403</h1>
        <h2>Permiso denegado</h2>
        <p>No tienes permisos para acceder a esta sección.</p>

        <Button
          label="Volver al menú principal"
          icon="pi pi-home"
          onClick={() => navigate("/menu-principal")}
        />
      </div>
    </div>
  );
}

export default ForbiddenPage;