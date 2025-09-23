import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "../../components/ui/Button";
import { paths } from "../../routes/paths";
import type { LoginCredentials } from "../../types/user";
import "./LoginPage.css";

export const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: LoginCredentials) => ({
      ...prev,
      [name]: value,
    }));
    // Limpar erro quando o usuário começar a digitar
    if (error) clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return;
    }

    try {
      await login(formData);
      navigate(paths.dashboard);
    } catch (error) {
      // O erro já é tratado pelo contexto
      console.error("Erro no login:", error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h2 className="login-title">Bem-vindo de volta</h2>
        <p className="login-subtitle">
          Entre com suas credenciais para acessar o sistema
        </p>
      </div>

      <div className="login-form-container">
        <div className="login-form-card">
          <form className="login-form" onSubmit={handleSubmit}>
            {error && <div className="login-error">{error}</div>}

            <div className="login-field">
              <label htmlFor="email" className="login-label">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="login-input"
                placeholder="Digite seu e-mail"
              />
            </div>

            <div className="login-field">
              <label htmlFor="password" className="login-label">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="login-input"
                placeholder="Digite sua senha"
              />
            </div>

            <div className="login-options">
              <div className="login-checkbox-container">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="login-checkbox"
                />
                <label htmlFor="remember-me" className="login-checkbox-label">
                  Lembrar por 30 dias
                </label>
              </div>

              <a href="#" className="login-link">
                Esqueceu a senha?
              </a>
            </div>

            <div className="login-buttons">
              <Button
                type="submit"
                className="login-button"
                size="lg"
                isLoading={loading}
                disabled={!formData.email || !formData.password}
              >
                Entrar
              </Button>
            </div>

            <div className="login-footer">
              <span className="login-footer-text">
                Não tem uma conta?{" "}
                <Link to={paths.register} className="login-footer-link">
                  Cadastre-se
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
