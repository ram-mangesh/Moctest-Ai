import React, { useState } from "react";
import api from "../Api/axios";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Registration = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", formData);
      alert(t("auth.registerSuccess"));
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || t("auth.registerFail"));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-2xl space-y-5
                   bg-white dark:bg-gray-800
                   border border-gray-200 dark:border-gray-700
                   shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-center
                       text-gray-800 dark:text-gray-100">
          {t("auth.registerTitle")}
        </h2>

        {/* NAME */}
        <div>
          <label className="block mb-1 font-medium
                            text-gray-700 dark:text-gray-300">
            {t("auth.name")}
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border
                       bg-white dark:bg-gray-900
                       text-gray-800 dark:text-gray-100
                       border-gray-300 dark:border-gray-700
                       focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* EMAIL */}
        <div>
          <label className="block mb-1 font-medium
                            text-gray-700 dark:text-gray-300">
            {t("auth.email")}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border
                       bg-white dark:bg-gray-900
                       text-gray-800 dark:text-gray-100
                       border-gray-300 dark:border-gray-700
                       focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* PHONE */}
        <div>
          <label className="block mb-1 font-medium
                            text-gray-700 dark:text-gray-300">
            {t("auth.phone")}
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border
                       bg-white dark:bg-gray-900
                       text-gray-800 dark:text-gray-100
                       border-gray-300 dark:border-gray-700
                       focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block mb-1 font-medium
                            text-gray-700 dark:text-gray-300">
            {t("auth.password")}
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 rounded-xl border
                       bg-white dark:bg-gray-900
                       text-gray-800 dark:text-gray-100
                       border-gray-300 dark:border-gray-700
                       focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-xl font-medium
                     bg-blue-600 hover:bg-blue-700
                     text-white transition"
        >
          {t("common.register")}
        </button>

        <p className="text-center text-sm
                      text-gray-600 dark:text-gray-400">
          {t("auth.haveAccount")}{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            {t("common.login")}
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Registration;