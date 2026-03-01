import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import { useTranslation } from "react-i18next";

const ExamPage = () => {
  const { t } = useTranslation();
  const { examId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    api
      .get(`/user/subjects?examId=${examId}`)
      .then(res => setSubjects(res.data));
  }, [examId]);

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-4">
        {t("exam.subjects")}
      </h2>

      {subjects.length === 0 && (
        <p className="text-gray-500">
          {t("exam.noSubjects")}
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {subjects.map(s => (
          <div
            key={s.id}
            onClick={() => navigate(`/subject/${s.id}`)}
            className="bg-white p-4 rounded shadow cursor-pointer"
          >
            {s.name}
          </div>
        ))}
      </div>
    </UserLayout>
  );
};

export default ExamPage;