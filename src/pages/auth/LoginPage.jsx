import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Toast } from "primereact/toast";
import { login } from "../../services/auth.service";

// Estilos
import "./LoginPage.css"

function LoginPage() {
  const navigate = useNavigate();
  const toast = useRef(null);

  const [form, setForm] = useState({ userName: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response = await login(form);

      if (!response.success) {
        toast.current.show({
          severity: "error",
          summary: "Error de inicio de sesión",
          detail: response.message || "No se pudo iniciar sesión.",
          life: 3000,
        });

        return;
      }

      if (response.data?.token) {
        sessionStorage.setItem("token", response.data.token);
      }

      sessionStorage.setItem(
        "user",
        JSON.stringify({
          id: response.data.id,
          userName: response.data.userName,
          email: response.data.email,
        })
      );

      navigate("/menu-principal");
    } catch (error) {
      console.error("Error al iniciar sesión:", error);

      const message =
        error.response?.data?.message ||
        error.message ||
        "Error al conectar con el servidor.";

      toast.current.show({
        severity: "error",
        summary: "Error de inicio de sesión",
        detail: message,
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex align-items-center justify-content-center min-h-screen">
      <Toast ref={toast} />

      <div className="surface-card p-5 shadow-2 border-round w-full lg:w-4">
        <div className="text-center mb-5">
          <img src="/images/doc-gen.png" alt="logo" width="80" />
          <h2 className="mt-3">Generador de Documentos</h2>
        </div>

        <div className="mb-4">
          <label className="block mb-2">Usuario</label>
          <InputText
            className="w-full"
            value={form.userName}
            onChange={(e) => handleChange("userName", e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">Contraseña</label>

          <div className="login-password-wrapper">
            <Password
              feedback={false}
              toggleMask
              className="w-full"
              inputClassName="w-full"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />
          </div>
        </div>

        <Button
          label="Iniciar Sesión"
          icon="pi pi-sign-in"
          className="w-full"
          loading={loading}
          onClick={handleLogin}
        />
      </div>
    </div>
  );
}

export default LoginPage;