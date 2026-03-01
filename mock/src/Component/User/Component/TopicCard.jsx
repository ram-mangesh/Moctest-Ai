  import { useNavigate } from "react-router-dom";
  import { Play } from "lucide-react";
  import { useTranslation } from "react-i18next";

  const TopicCTA = ({ topic }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
      <div
        className="
          bg-white dark:bg-gray-800
          border border-gray-200 dark:border-gray-700
          rounded-lg p-4
          flex items-center justify-between
          transition-colors
        "
      >
        <div>
          <h3 className="font-medium text-gray-800 dark:text-gray-100">
            {topic.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {topic.questionCount ?? "—"} {t("exam.questions")}
          </p>
        </div>

        <button
          onClick={() => navigate(`/test/${topic.id}`)}
          className="
            flex items-center gap-2
            text-blue-600 dark:text-blue-400
            hover:text-blue-700 dark:hover:text-blue-300
            transition
          "
        >
          <Play size={18} />
          {t("common.start")}
        </button>
      </div>
    );
  };

  export default TopicCTA;