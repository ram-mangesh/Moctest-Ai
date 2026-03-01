import React from "react";
import { useTranslation } from "react-i18next";

const TestHeader = ({ examName, duration, onTimeUp, analytics }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`px-6 py-3 flex justify-between
      ${analytics?.showCalmUI ? "bg-slate-700" : "bg-blue-600"}
      text-white`}
    >
      {/* EXAM NAME */}
      <h1>{examName}</h1>

      {/* READINESS */}
      <p>
        {t("progress.readiness", { defaultValue: "Readiness" })}:
        <strong className="ml-2">
          {analytics?.readiness ?? 50}%
        </strong>
      </p>

      {/* STRATEGY WARNING */}
      {analytics?.strategyWarning && (
        <p className="text-yellow-300">
          ⚠️ {t("mock.strategyRisk", { defaultValue: "Strategy Risk" })}
        </p>
      )}
    </div>
  );
};

export default TestHeader;