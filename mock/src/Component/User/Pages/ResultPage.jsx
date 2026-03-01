import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const Result = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};

  const {
    total = 0,
    correct = 0,
    wrong = 0,
    weakTopics = [],
    aiRecommendation = "",
    attemptId = null
  } = state;

  const [aiText, setAiText] = useState(aiRecommendation);

  const percentage =
    total > 0 ? ((correct / total) * 100).toFixed(1) : 0;

  const isPass = percentage >= 40;

  // 🔥 POLL AI RESULT
  useEffect(() => {
    if (!attemptId) return;

    let stopped = false;

    const interval = setInterval(async () => {
      try {
        const res = await api.get(
          `/user/test/ai-result?attemptId=${attemptId}`
        );

        if (
          !stopped &&
          res.data &&
          res.data.aiRecommendation &&
          res.data.aiRecommendation.trim().length > 0
        ) {
          setAiText(res.data.aiRecommendation);
          clearInterval(interval);
        }
      } catch (err) {
        console.error("AI polling failed", err);
      }
    }, 3000);

    return () => {
      stopped = true;
      clearInterval(interval);
    };
  }, [attemptId]);

  // ✅ no state case
  if (!location.state) {
    return (
      <div className="h-screen flex items-center justify-center text-lg">
        {t("result.noResult")}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white shadow-lg rounded p-6">

        <h2 className="text-2xl font-bold mb-4 text-center">
          {t("result.title")}
        </h2>

        {/* SCORE */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-center">
          <div className="bg-gray-100 p-3 rounded">
            <p>{t("result.total")}</p>
            <p className="text-xl font-semibold">{total}</p>
          </div>

          <div className="bg-green-100 p-3 rounded">
            <p>{t("result.correct")}</p>
            <p className="text-xl font-semibold text-green-700">
              {correct}
            </p>
          </div>

          <div className="bg-red-100 p-3 rounded">
            <p>{t("result.wrong")}</p>
            <p className="text-xl font-semibold text-red-700">
              {wrong}
            </p>
          </div>

          <div className="bg-blue-100 p-3 rounded">
            <p>{t("result.score")}</p>
            <p className="text-xl font-semibold text-blue-700">
              {percentage}%
            </p>
          </div>
        </div>

        {/* PASS / FAIL */}
        <div
          className={`text-center font-semibold p-2 rounded mb-4
          ${isPass
            ? "bg-green-200 text-green-800"
            : "bg-red-200 text-red-800"}`}
        >
          {isPass
            ? t("result.pass")
            : t("result.needsImprovement")}
        </div>

        {/* WEAK TOPICS */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">
            {t("result.weakTopics")}
          </h3>

          {weakTopics.length === 0 ? (
            <p className="text-green-600">
              {t("result.noWeakTopics")}
            </p>
          ) : (
            <ul className="list-disc ml-6">
              {weakTopics.map((topic, index) => (
                <li key={index}>{topic}</li>
              ))}
            </ul>
          )}
        </div>

        {/* AI RECOMMENDATION */}
        <div className="bg-blue-50 p-4 rounded mb-4">
          <h3 className="font-semibold mb-1">
            {t("result.aiRecommendation")}
          </h3>
          <p className="text-sm text-gray-700">
            {aiText || t("result.aiGenerating")}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            {t("common.back")}
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {t("result.retry")}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Result;