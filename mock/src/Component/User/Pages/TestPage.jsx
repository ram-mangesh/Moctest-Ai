import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";

const TestPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    api.get(`/user/questions?topicId=${topicId}`).then(res => setQuestions(res.data));  }, [topicId]);

  const answer = (i) => {
    if (i === questions[index].correct) {
      setScore(score + 1);
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  if (!questions.length) return null;

  return (
    <UserLayout>
      <h3 className="font-bold mb-4">
        Question {index + 1}/{questions.length}
      </h3>

      <p className="mb-4">{questions[index].question}</p>

      {questions[index].options.map((opt, i) => (
        <button
          key={i}
          onClick={() => answer(i)}
          className="block w-full bg-white border p-2 mb-2 rounded"
        >
          {opt}
        </button>
      ))}
    </UserLayout>
  );
};

export default TestPage;
