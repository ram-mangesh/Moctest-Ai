import { useTranslation } from "react-i18next";

const FooterControls = ({
  currentQ,
  total,
  setCurrentQ,
  review,
  setReview,
  onSubmit
}) => {
  const { t } = useTranslation();

  const markForReview = () => {
    setReview(prev => new Set([...prev, currentQ]));
    if (currentQ < total - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  return (
    <div className="bg-white p-4 flex justify-between shadow">

      <button
        disabled={currentQ === 0}
        onClick={() => setCurrentQ(currentQ - 1)}
      >
        {t("mock.previous")}
      </button>

      <button
        onClick={markForReview}
        className="bg-yellow-400 px-4 rounded"
      >
        {t("mock.markForReview")}
      </button>

      <button
        disabled={currentQ === total - 1}
        onClick={() => setCurrentQ(currentQ + 1)}
      >
        {t("mock.next")}
      </button>

      <button
        onClick={onSubmit}
        className="bg-red-500 text-white px-4 rounded"
      >
        {t("mock.submit")}
      </button>
    </div>
  );
};

export default FooterControls;