import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const HistoryPage = () => {
  const { t } = useTranslation();
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    api
      .get("/user/test/attempts")
      .then(res => setAttempts(res.data))
      .catch(() => console.log("Failed to load history"));
  }, []);

  return (
    <div className="p-6">
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        {t("history.title")}
      </h2>

      {/* Table Wrapper */}
      <div
        className="
          bg-white dark:bg-gray-800
          shadow dark:shadow-lg
          rounded
          overflow-x-auto
          border border-gray-200 dark:border-gray-700
        "
      >
        <table className="w-full text-sm">
          {/* Table Head */}
          <thead className="bg-gray-100 dark:bg-gray-900">
            <tr>
              <th className="p-3 text-left text-gray-700 dark:text-gray-300">
                {t("history.date")}
              </th>
              <th className="p-3 text-left text-gray-700 dark:text-gray-300">
                {t("history.exam")}
              </th>
              <th className="p-3 text-left text-gray-700 dark:text-gray-300">
                {t("history.subject")}
              </th>
              <th className="p-3 text-left text-gray-700 dark:text-gray-300">
                {t("history.topic")}
              </th>
              <th className="p-3 text-center text-gray-700 dark:text-gray-300">
                {t("history.total")}
              </th>
              <th className="p-3 text-center text-green-600 dark:text-green-400">
                {t("history.correct")}
              </th>
              <th className="p-3 text-center text-red-600 dark:text-red-400">
                {t("history.wrong")}
              </th>
              <th className="p-3 text-center text-gray-700 dark:text-gray-300">
                {t("history.score")}
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {attempts.map((a, i) => (
              <tr
                key={i}
                className="
                  border-t border-gray-200 dark:border-gray-700
                  hover:bg-gray-50 dark:hover:bg-gray-700/50
                "
              >
                <td className="p-3 text-gray-800 dark:text-gray-100">
                  {new Date(a.attemptedAt).toLocaleDateString()}
                </td>
                <td className="p-3 font-medium text-gray-800 dark:text-gray-100">
                  {a.exam}
                </td>
                <td className="p-3 text-gray-700 dark:text-gray-300">
                  {a.subject}
                </td>
                <td className="p-3 text-gray-700 dark:text-gray-300">
                  {a.topic}
                </td>
                <td className="p-3 text-center text-gray-700 dark:text-gray-300">
                  {a.total}
                </td>
                <td className="p-3 text-center text-green-600 dark:text-green-400">
                  {a.correct}
                </td>
                <td className="p-3 text-center text-red-600 dark:text-red-400">
                  {a.wrong}
                </td>
                <td className="p-3 text-center font-semibold text-gray-800 dark:text-gray-100">
                  {a.scorePercent}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {attempts.length === 0 && (
          <p className="p-4 text-center text-gray-500 dark:text-gray-400">
            {t("history.empty")}
          </p>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;