import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserLayout from "../User/UserLayout";

const RealExamPreviewPage = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [duration, setDuration] = useState(1800); // default 30 min

  useEffect(() => {
    api.get(`/real-exam/preview?examId=${examId}`)
      .then(res => setData(res.data));
  }, [examId]);

  if (!data) return <div>Loading...</div>;

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-4">Real Exam</h2>

      <p>Total Questions: {data.totalQuestions}</p>
      <p>Remaining Questions: {data.remainingQuestions}</p>

      <div className="mt-4">
        <label className="block mb-1">Select Time</label>
        <select
          value={duration}
          onChange={e => setDuration(+e.target.value)}
          className="border p-2 rounded"
        >
          <option value={1800}>30 Minutes</option>
          <option value={2700}>45 Minutes</option>
          <option value={3600}>60 Minutes</option>
        </select>
      </div>

      <button
        onClick={() =>
          navigate(`/real-exam/start/${examId}`, {
            state: { duration }
          })
        }
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Start Exam
      </button>
    </UserLayout>
  );
};

export default RealExamPreviewPage;