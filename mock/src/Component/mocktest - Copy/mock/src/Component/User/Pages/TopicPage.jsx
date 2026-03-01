import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import TopicCard from "../Component/TopicCard";
import { useTranslation } from "react-i18next";

const TopicPage = () => {
  const { t } = useTranslation();
  const { subjectId } = useParams();
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    api
      .get(`/user/topics?subjectId=${subjectId}`)
      .then(res => setTopics(res.data));
  }, [subjectId]);

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-6">
        {t("exam.topics")}
      </h2>

      {topics.length === 0 && (
        <p className="text-gray-500">
          {t("exam.noTopics")}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topics.map(topic => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </UserLayout>
  );
};

export default TopicPage;