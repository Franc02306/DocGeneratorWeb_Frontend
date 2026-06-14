import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Páginas
import LoginPage from "../pages/auth/LoginPage";
import HomePage from "../pages/home/HomePage";
import DocumentsPage from "../pages/documents/DocumentsPage";
import SettingsPage from "../pages/settings/SettingsPage";

// Rutas Protegidas
import ProtectedRoute from "./ProtectedRoute";

// Layout Principal
import MainLayout from "../components/layout/MainLayout";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/menu-principal" element={<HomePage />} />
            <Route path="/documentos" element={<DocumentsPage />} />
            <Route path="/configuracion" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route
          path="*"
          element={<Navigate to="/menu-principal" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;