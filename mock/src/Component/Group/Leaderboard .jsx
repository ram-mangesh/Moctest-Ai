import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../Api/axios";
import { useTranslation } from "react-i18next";

const Leaderboard = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [rows, setRows] = useState([]);

  const load = async () => {
    const res = await api.get(`/group-exam/${id}/leaderboard`);
    setRows(res.data);
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        🏆 {t("leaderboard.title")}
      </h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">{t("leaderboard.rank")}</th>
            <th className="p-2">{t("leaderboard.user")}</th>
            <th className="p-2">
              {t("leaderboard.correctAttempted")}
            </th>
            <th className="p-2">{t("leaderboard.time")}</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((p, index) => (
            <tr key={p.userId} className="border-t text-center">
              <td className="p-2">{index + 1}</td>
              <td className="p-2">{p.username}</td>
              <td className="p-2">
                {p.score} / {p.attempted}
              </td>
              <td className="p-2">
                {p.timeTaken}s
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;