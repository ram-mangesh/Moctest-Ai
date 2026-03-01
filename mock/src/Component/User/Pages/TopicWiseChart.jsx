import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";

const dark = document.documentElement.classList.contains("dark");

const TopicWiseChart = ({ data }) => {
  const { t } = useTranslation();

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400">
        {t("charts.noTopicData")}
      </p>
    );
  }

  const sorted = [...data].sort(
    (a, b) => a.avgScore - b.avgScore
  );

  return (
    <div className="w-full h-80">
      <ResponsiveContainer>
        <BarChart data={sorted}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={dark ? "#374151" : "#e5e7eb"}
          />

          <XAxis
            dataKey="topic"
            tick={{
              fill: dark ? "#d1d5db" : "#6b7280",
              fontSize: 12,
            }}
          />

          <YAxis
            domain={[0, 100]}
            tick={{
              fill: dark ? "#d1d5db" : "#6b7280",
              fontSize: 12,
            }}
          />

          <Tooltip
            formatter={(value) => [
              `${value}%`,
              t("charts.avgScore")
            ]}
            contentStyle={{
              backgroundColor: dark ? "#111827" : "#ffffff",
              border: dark ? "1px solid #374151" : "1px solid #e5e7eb",
              color: dark ? "#f9fafb" : "#111827",
              borderRadius: 8,
            }}
          />

          <Bar
            dataKey="avgScore"
            fill={dark ? "#4ade80" : "#16a34a"}
            radius={[10, 10, 0, 0]}
            barSize={42}
            isAnimationActive
            animationDuration={700}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopicWiseChart;