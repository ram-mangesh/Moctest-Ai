import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";

const COLORS = [
  "url(#greenGradient)",
  "url(#blueGradient)",
  "url(#redGradient)",
];

const dark = document.documentElement.classList.contains("dark");

const ScoreDonutChart = ({ attempts }) => {
  const { t } = useTranslation();

  if (!attempts || attempts.length === 0) {
    return (
      <p className="text-center text-gray-500">
        {t("charts.noDistribution")}
      </p>
    );
  }

  const distribution = [
    {
      name: t("charts.excellent"),
      value: attempts.filter(a => a.scorePercent >= 80).length,
    },
    {
      name: t("charts.good"),
      value: attempts.filter(
        a => a.scorePercent >= 60 && a.scorePercent < 80
      ).length,
    },
    {
      name: t("charts.needsImprovement"),
      value: attempts.filter(a => a.scorePercent < 60).length,
    },
  ];

  const avgScore = Math.round(
    attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length
  );

  return (
    <div className="w-full h-80 flex flex-col items-center">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={distribution}
            dataKey="value"
            nameKey="name"
            innerRadius={75}
            outerRadius={120}
            paddingAngle={5}
            cornerRadius={12}
            startAngle={90}
            endAngle={-270}
          >
            {distribution.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <text
            x="50%"
            y="48%"
            textAnchor="middle"
            className={
              dark
                ? "fill-gray-100 text-3xl font-bold"
                : "fill-gray-800 text-3xl font-bold"
            }
          >
            {avgScore}%
          </text>

          <text
            x="50%"
            y="58%"
            textAnchor="middle"
            className={
              dark
                ? "fill-gray-400 text-sm"
                : "fill-gray-500 text-sm"
            }
          >
            {t("charts.avgScore")}
          </text>

          <Tooltip
            formatter={(value, name) => [
              `${value} ${t("charts.attempts")}`,
              name
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreDonutChart;