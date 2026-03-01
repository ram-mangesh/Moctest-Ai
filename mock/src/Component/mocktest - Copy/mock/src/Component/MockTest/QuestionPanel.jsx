import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { trackAttempt } from "./trackAttempt";
import useTextToSpeech from "../hooks/useTextToSpeech";

const QuestionPanel = ({
  question,
  index,
  sessionId,
  answers,
  setAnswers,
  analytics,
  triggerAnalysis
}) => {
  const { t } = useTranslation();
  const startTimeRef = useRef(Date.now());
  const optionChangesRef = useRef(0);
  const { speak, stop } = useTextToSpeech();

  const selectOption = async (optIndex) => {
    if (answers[question.id] !== undefined) {
      optionChangesRef.current += 1;
    }

    setAnswers(prev => ({
      ...prev,
      [question.id]: optIndex
    }));

    const timeSpent =
      Math.floor((Date.now() - startTimeRef.current) / 1000);

    await trackAttempt(
      {
        sessionId,
        questionId: question.id,
        timeSpent,
        optionChanges: optionChangesRef.current,
        revisits: 0,
        answeredCorrect: question.correct === optIndex
      },
      triggerAnalysis
    );
  };

  useEffect(() => {
    startTimeRef.current = Date.now();
    optionChangesRef.current = 0;
  }, [question.id]);

  return (
    <div className="flex-1 bg-white p-6 rounded shadow">

      {/* AI WARNING */}
      {analytics?.mistakeRisk && (
        <p
          key={`warn-${analytics.warningTick}`}
          className="text-red-600 text-sm mb-2 animate-pulse"
        >
          ⚠️ {t("mock.carelessWarning")}
        </p>
      )}

      {/* QUESTION */}
      <h3 className="font-semibold mb-4">
        {t("mock.question")} {index + 1}. {question.question}
      </h3>

      {/* OPTIONS */}
      {question.options.map((opt, i) => (
        <button
          key={i}
          onClick={() => selectOption(i)}
          className={`block w-full text-left p-2 rounded mb-2
            ${
              answers[question.id] === i
                ? "bg-blue-200"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
};

export default QuestionPanel;