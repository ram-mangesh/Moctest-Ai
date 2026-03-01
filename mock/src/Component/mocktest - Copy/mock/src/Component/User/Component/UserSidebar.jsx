import { NavLink } from "react-router-dom";
import { BookOpen, BarChart3, History } from "lucide-react";
import { useTranslation } from "react-i18next";

const linkBase =
  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition";

const UserSidebar = () => {
  const { t } = useTranslation();

  return (
    <aside
      className="
        hidden md:flex flex-col w-64
        bg-white dark:bg-gray-900
        border-r border-gray-200 dark:border-gray-700
        h-[calc(100vh-64px)]
        px-4 py-6
      "
    >
      {/* TITLE */}
      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">
        {t("sidebar.dashboard")}
      </h3>

      {/* NAVIGATION */}
      <nav className="flex flex-col gap-1">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`
          }
        >
          <BookOpen size={18} />
          {t("sidebar.allExams")}
        </NavLink>


        <NavLink
  to="/real-exams"
  className={({ isActive }) =>
    `${linkBase} ${
      isActive
        ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
    }`
  }
>
  <BookOpen size={18} />
  {t("sidebar.realExams")}
</NavLink>

        <NavLink
          to="/progress"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`
          }
        >
          <BarChart3 size={18} />
          {t("sidebar.progress")}
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`
          }
        >
          <History size={18} />
          {t("sidebar.history")}
        </NavLink>

        

  <NavLink
          to="/real-exam-ranking"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`
          }
        >
          <History size={18} />
          {t("sidebar.Ranking")}
        </NavLink>

        <NavLink
          to="/group-exams"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`
          }
        >
          <History size={18} />
          {t("sidebar.groupExams")}
        </NavLink>

        {/* 📘 ASSIGNMENTS */}
<NavLink
  to="/assignments"
  className={({ isActive }) =>
    `${linkBase} ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-gray-700 hover:bg-gray-100"
    }`
  }
>
  📘 Assignments
</NavLink>
      </nav>

      {/* DIVIDER */}
      <div className="my-6 border-t border-gray-200 dark:border-gray-700" />

      {/* PROGRESS CARD */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {t("sidebar.overallProgress")}
        </h4>

        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full w-[40%]" />
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          {t("sidebar.syllabusCompleted", { percent: 40 })}
        </p>
      </div>
    </aside>
  );
};

export default UserSidebar;