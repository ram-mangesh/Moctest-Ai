import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const useAntiCheat = ({ onViolation }) => {
  const { t } = useTranslation();

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        onViolation(t("antiCheat.tabSwitch"));
      }
    };

    const handleBlur = () => {
      if (document.hidden) {
        onViolation(t("antiCheat.tabSwitch"));
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
    };
  }, [onViolation, t]);
};

export default useAntiCheat;