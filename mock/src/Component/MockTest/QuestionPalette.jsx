import { useTranslation } from "react-i18next";

const QuestionPalette = ({
  questions = [],
  currentQ = 0,
  setCurrentQ,
  answers = {},
  review = new Set()
}) => {
  const { t } = useTranslation();

  const getStatusColor = (index) => {
    if (review?.has?.(index) && answers[index] !== undefined)
      return "bg-purple-400";

    if (review?.has?.(index))
      return "bg-yellow-400";

    if (answers[index] !== undefined)
      return "bg-green-400";

    return "bg-gray-200";
  };

  return (
    <div className="w-64 bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">
        {t("mock.questions")}
      </h3>

      <div className="grid grid-cols-5 gap-2">
        {questions.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentQ(index)}
            className={`p-2 rounded text-sm text-black
              ${getStatusColor(index)}
              ${currentQ === index ? "ring-2 ring-blue-500" : ""}
            `}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionPalette;