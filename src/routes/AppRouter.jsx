import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Páginas
import LoginPage from "../pages/auth/LoginPage";
import HomePage from "../pages/home/HomePage";
import DocumentsPage from "../pages/documents/DocumentsPage";
import SettingsPage from "../pages/settings/SettingsPage";

// Páginas de Error
import NotFoundPage from "../pages/errors/NotFoundPage";
import ForbiddenPage from "../pages/errors/ForbiddenPage";

// Rutas Protegidas
import ProtectedRoute from "./ProtectedRoute";

// Layout Principal
import MainLayout from "../components/layout/MainLayout";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN */}
        <Route path="/login" element={<LoginPage />} />

        {/* RUTAS PROTEGIDAS */}
        <Route element={<ProtectedRoute />}>
          {/* PÁGINAS NORMALES CON LAYOUT */}
          <Route element={<MainLayout />}>
            <Route path="/menu-principal" element={<HomePage />} />
            <Route path="/documentos" element={<DocumentsPage />} />
            <Route path="/configuracion" element={<SettingsPage />} />
          </Route>

          {/* ERRORES FULL SCREEN */}
          <Route path="/sin-permiso" element={<ForbiddenPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;