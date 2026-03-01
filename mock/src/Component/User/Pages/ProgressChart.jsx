import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";

const dark = document.documentElement.classList.contains("dark");

const ProgressChart = ({ data }) => {
  const { t } = useTranslation();

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-gray-500">
        {t("charts.noData")}
      </p>
    );
  }

  return (
    <div className="w-full h-80">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid
            stroke={dark ? "#374151" : "#e5e7eb"}
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="date"
            tick={{
              fill: dark ? "#d1d5db" : "#6b7280",
              fontSize: 12
            }}
          />

          <YAxis
            domain={[0, 100]}
            tick={{
              fill: dark ? "#d1d5db" : "#6b7280",
              fontSize: 12
            }}
          />

          <Tooltip
            formatter={(value) => [
              `${value}%`,
              t("charts.score")
            ]}
            contentStyle={{
              backgroundColor: dark ? "#111827" : "#ffffff",
              border: dark ? "1px solid #374151" : "1px solid #e5e7eb",
              color: dark ? "#f9fafb" : "#111827",
            }}
          />

          <Line
            type="monotone"
            dataKey="score"
            stroke={dark ? "#60a5fa" : "#2563eb"}
            strokeWidth={4}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;