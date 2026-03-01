import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

import ProgressChart from "./ProgressChart";
import TopicWiseChart from "./TopicWiseChart";
import ScoreDonutChart from "./ScoreDonutChart";

const ProgressPage = () => {
  const { t } = useTranslation();
  const [attemptsRaw, setAttemptsRaw] = useState([]);

  useEffect(() => {
    api
      .get("/user/test/attempts")
      .then(res => setAttemptsRaw(res.data))
      .catch(() => console.log("Failed to load attempts"));
  }, []);

  /* ======================
     📊 STATS CALCULATIONS
     ====================== */
  const totalAttempts = attemptsRaw.length;

  const avgScore =
    totalAttempts === 0
      ? 0
      : Math.round(
          attemptsRaw.reduce((s, a) => s + a.scorePercent, 0) /
          totalAttempts
        );

  const bestScore =
    totalAttempts === 0
      ? 0
      : Math.max(...attemptsRaw.map(a => a.scorePercent));

  /* ======================
     📈 PROGRESS LINE DATA
     ====================== */
  const progressData = attemptsRaw.map(a => ({
    date: new Date(a.attemptedAt).toLocaleDateString(),
    score: a.scorePercent
  }));

  /* ======================
     📊 TOPIC-WISE DATA
     ====================== */
  const topicMap = {};

  attemptsRaw.forEach(a => {
    if (!topicMap[a.topic]) {
      topicMap[a.topic] = { total: 0, count: 0 };
    }
    topicMap[a.topic].total += a.scorePercent;
    topicMap[a.topic].count++;
  });

  const topicWiseData = Object.entries(topicMap).map(
    ([topic, val]) => ({
      topic,
      avgScore: Math.round(val.total / val.count)
    })
  );

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-6">
        {t("progress.title")}
      </h2>

      {/* ======================
          🔢 STATS CARDS
         ====================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("progress.attempts")}
          </p>
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {totalAttempts}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("progress.averageScore")}
          </p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {avgScore}%
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("progress.bestScore")}
          </p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {bestScore}%
          </p>
        </div>
      </div>

      {/* ======================
          📈 SCORE OVER TIME
         ====================== */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4 mb-6">
        <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-100">
          {t("progress.scoreOverTime")}
        </h3>
        <ProgressChart data={progressData} />
      </div>

      {/* ======================
          📊 SCORE DISTRIBUTION
         ====================== */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4 mb-6">
        <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-100">
          {t("progress.scoreDistribution")}
        </h3>
        <ScoreDonutChart attempts={attemptsRaw} />
      </div>

      {/* ======================
          🟢 TOPIC-WISE PERFORMANCE
         ====================== */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4">
        <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-100">
          {t("progress.topicWise")}
        </h3>
        <TopicWiseChart data={topicWiseData} />
      </div>

    </div>
  );
};

export default ProgressPage;