import { NavLink } from "react-router-dom";

function Sidebar({ collapsed }) {
  return (
    <aside className={`main-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-logo">
        <img src="/images/doc-gen.png" alt="logo" />

        {!collapsed && <span>DocGenerator</span>}
      </div>

      <nav className="sidebar-menu">
        <NavLink
          to="/menu-principal"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <i className="pi pi-home"></i>
          {!collapsed && <span>Inicio</span>}
        </NavLink>

        <NavLink
          to="/documentos"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <i className="pi pi-file"></i>
          {!collapsed && <span>Documentos</span>}
        </NavLink>

        <NavLink
          to="/configuracion"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <i className="pi pi-cog"></i>
          {!collapsed && <span>Configuración</span>}
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;