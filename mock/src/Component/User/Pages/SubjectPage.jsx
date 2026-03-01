import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import SubjectCard from "../Component/SubjectCard";
import { useTranslation } from "react-i18next";

const SubjectPage = () => {
  const { t } = useTranslation();
  const { examId } = useParams();
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (!examId) return;

    api
      .get(`/user/subjects?examId=${examId}`)
      .then(res => setSubjects(res.data));
  }, [examId]);

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-6">
        {t("exam.subjects")}
      </h2>

      {subjects.length === 0 && (
        <p className="text-gray-500">
          {t("exam.noSubjects")}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map(subject => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </div>
    </UserLayout>
  );
};

export default SubjectPage;