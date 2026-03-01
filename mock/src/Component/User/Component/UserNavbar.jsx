import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const UserNavbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const name = localStorage.getItem("name") || t("common.user");
  const firstLetter = name.charAt(0).toUpperCase();

  /* 🌐 LANGUAGE CHANGE */
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  /* 🌗 THEME */
  useEffect(() => {
    const html = document.documentElement;
    dark ? html.classList.add("dark") : html.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  /* 🔍 SEARCH (debounced) */
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      api
        .get(`/api/user/exams/search?query=${query}`)
        .then(res => setResults(res.data))
        .catch(() => setResults([]));
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-4 py-3
                    flex justify-between items-center">

      {/* LOGO */}
      <h1
        onClick={() => navigate("/")}
        className="font-bold text-xl cursor-pointer
                   text-blue-600 dark:text-blue-400"
      >
        ExamPrep
      </h1>

      {/* SEARCH */}
      <div className="relative w-64 hidden md:block">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t("navbar.searchPlaceholder")}
          className="w-full px-3 py-2 text-sm rounded border
                     bg-white dark:bg-gray-800
                     text-gray-800 dark:text-gray-100
                     border-gray-300 dark:border-gray-700
                     focus:outline-none"
        />

        {results.length > 0 && (
          <div className="absolute z-50 mt-1 w-full bg-white
                          dark:bg-gray-800 border rounded shadow">
            {results.map(exam => (
              <div
                key={exam.id}
                onClick={() => navigate(`/exam/${exam.id}`)}
                className="px-3 py-2 text-sm cursor-pointer
                           hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {exam.name}
                <span className="text-xs text-gray-400 ml-2">
                  ({exam.subjectCount} {t("exam.subjects")})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 relative">

        {/* 🌍 LANGUAGE SWITCHER */}
        <select
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="text-sm px-2 py-1 rounded border
                     bg-white dark:bg-gray-800
                     text-gray-800 dark:text-gray-100"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="mr">मराठी</option>
        </select>

        {/* 🌗 THEME TOGGLE */}
        <button
          onClick={() => setDark(!dark)}
          className="text-lg"
          title={t("navbar.toggleTheme")}
        >
          {dark ? "🌙" : "☀️"}
        </button>

        <span className="hidden md:block text-gray-600 dark:text-gray-300">
          {name}
        </span>

        {/* AVATAR */}
        <div
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-blue-600
                     text-white flex items-center justify-center
                     font-semibold cursor-pointer"
        >
          {firstLetter}
        </div>

        {open && (
          <div className="absolute right-0 top-12 w-32
                          bg-white dark:bg-gray-800
                          border rounded shadow">
            <button
              onClick={logout}
              className="w-full text-left px-4 py-2 text-sm
                         hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {t("navbar.logout")}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default UserNavbar;