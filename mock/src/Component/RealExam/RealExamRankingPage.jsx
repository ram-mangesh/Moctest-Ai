import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserLayout from "../User/UserLayout";

const RealExamRankingPage = () => {
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/user/exams").then(res => setExams(res.data));
  }, []);

  const searchRank = async () => {
    if (!examId) return;
    setLoading(true);

    const res = await api.get(
      `/real-exam/ranking?examId=${examId}`
    );
    setRows(res.data);
    setLoading(false);
  };

  // ✅ SAFE TIME FORMATTER
  const formatTime = (seconds) => {
    if (!seconds && seconds !== 0) return "—";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  return (
    <UserLayout>
      <div className="p-6">

        {/* SEARCH BAR */}
        <div className="flex gap-3 mb-6">
          <select
            value={examId}
            onChange={e => setExamId(e.target.value)}
            className="border p-2 rounded w-64"
          >
            <option value="">Select Exam</option>
            {exams.map(e => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>

          <button
            onClick={searchRank}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Search
          </button>
        </div>

        {/* TABLE */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full bg-white shadow rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Rank</th>
                <th className="p-3">User</th>
                <th className="p-3">Total</th>
                <th className="p-3">Correct</th>
                <th className="p-3">Wrong</th>
                <th className="p-3">Score %</th>
                <th className="p-3">Time</th> {/* ✅ ADDED */}
              </tr>
            </thead>

            <tbody>
              {rows.map(r => (
                <tr key={r.rank} className="border-t text-center">
                  <td className="p-2 font-bold">{r.rank}</td>
                  <td className="p-2">{r.userName}</td>
                  <td className="p-2">{r.total}</td>
                  <td className="p-2 text-green-600">{r.correct}</td>
                  <td className="p-2 text-red-600">{r.wrong}</td>
                  <td className="p-2 font-semibold">
                    {r.scorePercent.toFixed(1)}%
                  </td>
                  <td className="p-2 text-gray-600">
                    {formatTime(r.timeTakenSeconds)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {rows.length === 0 && !loading && (
          <p className="text-gray-500 mt-4">
            No ranking data available
          </p>
        )}
      </div>
    </UserLayout>
  );
};

export default RealExamRankingPage;