import { useNavigate } from "react-router-dom";
import { Layers, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const SubjectCard = ({ subject }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div
      onClick={() => navigate(`/subject/${subject.id}`)}
      className="
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-xl p-5 cursor-pointer
        transition-all duration-200
        hover:shadow-md dark:hover:shadow-lg
        hover:-translate-y-1
        group
      "
    >
      {/* Icon + Title */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
          <Layers
            className="text-purple-600 dark:text-purple-400"
            size={20}
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {subject.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t("exam.topics")}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5">
        <span className="text-xs text-gray-400 dark:text-gray-500">
          {subject.topicCount ?? "—"} {t("exam.topics")}
        </span>

        <ArrowRight
          size={16}
          className="
            text-gray-400 dark:text-gray-500
            group-hover:text-purple-600 dark:group-hover:text-purple-400
            transition
          "
        />
      </div>
    </div>
  );
};

export default SubjectCard;