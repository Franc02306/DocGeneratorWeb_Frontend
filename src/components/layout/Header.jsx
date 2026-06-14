import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";

function Header({ onToggleSidebar }) {
  const navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("user") || "{}");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <header className="main-header">
      <div className="main-header-left">
        <Button
          icon="pi pi-bars"
          text
          rounded
          severity="secondary"
          onClick={onToggleSidebar}
        />

        <div className="main-header-title">
          Generador de Documentos
        </div>
      </div>

      <div className="main-header-actions">
        <div className="main-header-user">
          <span>{user.userName || "Usuario"}</span>
          <small>{user.email || ""}</small>
        </div>

        <Button
          icon="pi pi-sign-out"
          label="Salir"
          severity="secondary"
          outlined
          size="small"
          onClick={handleLogout}
        />
      </div>
    </header>
  );
}

export default Header;