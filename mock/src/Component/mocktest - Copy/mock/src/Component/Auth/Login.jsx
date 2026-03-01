import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../Api/axios";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("userId", res.data.id);

      navigate(res.data.role === "ADMIN" ? "/admin" : "/home");
    } catch {
      alert(t("auth.invalidLogin"));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-2xl space-y-5 bg-white dark:bg-gray-800 shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-center">
          {t("auth.loginTitle")}
        </h2>

        <div>
          <label className="block mb-1 font-medium">
            {t("auth.email")}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            {t("auth.password")}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-xl bg-blue-600 text-white"
        >
          {t("common.login")}
        </button>

        <p className="text-center text-sm">
          {t("auth.noAccount")}{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            {t("common.register")}
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;