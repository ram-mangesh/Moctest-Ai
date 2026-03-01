import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import ExamCard from "../Component/ExamCard";
import AiChatIcon from "../../Aichatboat/Chatboticon";
import AiChatSlider from "../../Aichatboat/AiChatSlider";

const Home = () => {
  const [exams, setExams] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api.get("/user/exams").then(res => setExams(res.data));
  }, []);

  return (
    <UserLayout>
      {/* Page Title */}
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        Choose an Exam
      </h2>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {exams.map(exam => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>

      {/* AI Chat */}
      <AiChatIcon onClick={() => setOpen(true)} />
      <AiChatSlider open={open} onClose={() => setOpen(false)} />
    </UserLayout>
  );
};

export default Home;