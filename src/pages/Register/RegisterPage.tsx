import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "../../components/ui/Button";
import { paths } from "../../routes/paths";
import type { RegisterCredentials } from "../../types/user";
import "./RegisterPage.css";

export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<RegisterCredentials>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "user",
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const { register, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpar erro quando o usuário começar a digitar
    if (error) clearError();
  };

  const validateForm = (): string | null => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return "Todos os campos são obrigatórios";
    }

    if (formData.password.length < 6) {
      return "A senha deve ter pelo menos 6 caracteres";
    }

    if (formData.password !== formData.confirmPassword) {
      return "As senhas não coincidem";
    }

    if (!acceptTerms) {
      return "Você deve aceitar os termos de uso";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      // Aqui você poderia usar um sistema de notificação ou estado de erro
      alert(validationError);
      return;
    }

    try {
      await register(formData);
      navigate(paths.dashboard);
    } catch (error) {
      // O erro já é tratado pelo contexto
      console.error("Erro no registro:", error);
    }
  };

  return (
    <div className="register-container">
      <div className="register-header">
        <h2 className="register-title">Criar conta</h2>
        <p className="register-subtitle">
          Preencha seus dados para começar a avaliar turmas
        </p>
      </div>

      <div className="register-form-container">
        <div className="register-form-card">
          <form className="register-form" onSubmit={handleSubmit}>
            {error && <div className="register-error">{error}</div>}

            <div className="register-field">
              <label htmlFor="name" className="register-label">
                Nome completo
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="register-input"
                placeholder="Digite seu nome completo"
              />
            </div>

            <div className="register-field">
              <label htmlFor="email" className="register-label">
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
                className="register-input"
                placeholder="Digite seu e-mail"
              />
            </div>

            <div className="register-field">
              <label htmlFor="phone" className="register-label">
                Telefone (Opcional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="register-input"
                placeholder="Digite seu telefone"
              />
            </div>

            <div className="register-field">
              <label htmlFor="password" className="register-label">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="register-input"
                placeholder="Digite sua senha (mín. 6 caracteres)"
              />
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword" className="register-label">
                Confirmar senha
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="register-input"
                placeholder="Confirme sua senha"
              />
            </div>

            <div className="register-checkbox-container">
              <input
                id="accept-terms"
                name="accept-terms"
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="register-checkbox"
              />
              <label htmlFor="accept-terms" className="register-checkbox-label">
                Concordo com os{" "}
                <a href="#" className="register-terms-link">
                  Termos de Uso
                </a>{" "}
                e{" "}
                <a href="#" className="register-terms-link">
                  Política de Privacidade
                </a>
              </label>
            </div>

            <div className="register-buttons">
              <Button
                type="submit"
                className="register-button"
                size="lg"
                isLoading={loading}
                disabled={
                  !formData.name ||
                  !formData.email ||
                  !formData.password ||
                  !formData.confirmPassword ||
                  !acceptTerms
                }
              >
                Cadastrar
              </Button>
            </div>

            <div className="register-footer">
              <span className="register-footer-text">
                Já tem uma conta?{" "}
                <Link to={paths.login} className="register-footer-link">
                  Entrar
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
