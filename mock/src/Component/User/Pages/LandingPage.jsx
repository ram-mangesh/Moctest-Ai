import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const slides = [
  {
    titleKey: "landing.slide1.title",
    highlightKey: "landing.slide1.highlight",
    descKey: "landing.slide1.desc",
    featureKeys: "landing.slide1.features"
  },
  {
    titleKey: "landing.slide2.title",
    highlightKey: "landing.slide2.highlight",
    descKey: "landing.slide2.desc",
    featureKeys: "landing.slide2.features"
  },
  {
    titleKey: "landing.slide3.title",
    highlightKey: "landing.slide3.highlight",
    descKey: "landing.slide3.desc",
    featureKeys: "landing.slide3.features"
  }
];

const LandingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-5">
        <h1 className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">
          {t("landing.brandPrimary")}
          <span className="text-gray-700 dark:text-gray-300">
            {t("landing.brandSecondary")}
          </span>
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-2 rounded border"
          >
            {dark ? "🌙" : "☀️"}
          </button>

          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border rounded"
          >
            {t("landing.login")}
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            {t("landing.register")}
          </button>
        </div>
      </header>

      {/* SLIDER */}
      <main className="flex flex-1 items-center justify-center px-10">
        <div className="max-w-3xl text-center">

          <h2 className="text-5xl font-extrabold">
            {t(slide.titleKey)}
          </h2>

          <p className="text-indigo-600 text-3xl font-bold mt-3">
            {t(slide.highlightKey)}
          </p>

          <p className="mt-6 text-lg">
            {t(slide.descKey)}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t(slide.featureKeys, { returnObjects: true }).map((f, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-4 rounded shadow"
              >
                {f}
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/login")}
            className="mt-10 px-10 py-4 text-lg font-semibold bg-indigo-600 text-white rounded"
          >
            {t("landing.startPractice")}
          </button>
        </div>
      </main>

      <footer className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
        {t("landing.footer")}
      </footer>
    </div>
  );
};

export default LandingPage;